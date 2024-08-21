import React from 'react'

const NewsItem = (props) => {


    
        let { title, description, iurl, newsUrl, author, date, source } = props;
        return (
            <>
                <div className="my-3">
                    <div className="card " style={{ width: "18rem" }}>

                        <div style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            position: 'absolute',
                            right: '0'
                        }}>
                            <span className=" badge rounded-pill bg-danger">
                                {source}</span>
                        </div>


                        <img src={!iurl ? "https://www.shutterstock.com/shutterstock/photos/1928997539/display_1500/stock-vector-breaking-news-template-with-d-red-and-blue-badge-breaking-news-text-on-dark-blue-with-earth-and-1928997539.jpg" : iurl} className="card-img-top" alt="..." />
                        <div className="card-body">
                            <h5 className="card-title">{title}...
                            </h5>
                            <p className="card-text">{description}...</p>
                            <p className="card-text"><small className="text-body-secondary">By {!author ? "Unknown" : author} at {new Date(date).toGMTString()}</small></p>
                            <a href={newsUrl} className="btn btn-sm btn-primary">Read More</a>

                        </div>
                    </div>
                </div>
            </>
        )
    }


export default NewsItem
