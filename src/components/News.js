import React, {useEffect,useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'

import InfiniteScroll from "react-infinite-scroll-component";
import { useActionData } from 'react-router-dom';

const News =(props) => {
 
   const[articles,setarticles] =useState([])
   const[loading,setloading] =useState(true)
   const[page,setpage] =useState(1)
   const[totalresults,settotalResults] =useState(0)
   
   const capitalizeFirstLetter = (string) => {
       return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    // document.title =`${capitalizeFirstLetter(props.category)} - NewsMonkey`;
    


       const updateNews=async()=>{
       props.setProgress(0);
        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apikey}&page=${page}&pageSize=${props.pageSize}`;
      
        setloading(true);
        let data = await fetch(url);
       props.setProgress(30);
        let parsedData = await data.json()
       props.setProgress(70);
       setarticles(parsedData.articles);
       settotalResults(parsedData.totalresults);
       setloading(false);
         
       props.setProgress(100);

    }
    useEffect(()=>{
      updateNews();

    },[])
  
    const fetchMoreData = async () => {  
      
        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=${props.apikey}&page=${page+1}&pageSize=${props.pageSize}`;
        setpage(page+1)
        let data = await fetch(url);
        let parsedData = await data.json()
        setarticles(articles.concat(parsedData.articles));
        settotalResults(parsedData.totalresults);
        
      };

 
        return (
            <div className="container my-3">
            <>
                <h1 className="text-center" style={{ margin: '35px 0px',marginTop:'90px' }}>NewsMonkey - Top {capitalizeFirstLetter(props.category)} Headlines</h1>
                {loading && <Spinner />}
                {/* <div className="row">
                    {loading && articles.map((element) => {
                        return <div className="col-md-4" key={element.url}>
                            <NewsItem title={element.title ? element.title : ""} description={element.description ? element.description : ""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
                        </div>
                    })}
                </div>
                {/* <div className="container d-flex justify-content-between">
                    <button disabled={this.state.page <= 1} type="button" className="btn btn-dark" onClick={this.handlePrevClick}> &larr; Previous</button>
                    <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults /props.pageSize)} type="button" className="btn btn-dark" onClick={this.handleNextClick}>Next &rarr;</button>
                </div> */}
            
                <InfiniteScroll
                    dataLength={articles.length}
                    next={fetchMoreData}
                    hasMore={articles.length !== totalresults}
                    loader={<Spinner/>}>
                
                    <div className="container">

                    <div className="row">
                        {articles.map((element) => {
                            return <div className="col-md-4" key={element.url}>
                                <NewsItem title={element.title ? element.title : ""} description={element.description ? element.description : ""} iurl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
                            </div>
                        })}
                    </div>
                    </div> 
                   
                </InfiniteScroll>

            </>
            </div>
        )
    }
  
  News.defaultProps={
    country:'in',
    pageSize:8,
    category:'general'
  }
  News.propTypes={
    country:PropTypes.string,
    pageSize:PropTypes.number,
    category:PropTypes.string
  }
export default News