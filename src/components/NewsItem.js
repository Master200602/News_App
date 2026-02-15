import React from 'react'

const NewsItem = (props) => {
    let { title, description, iurl, newsUrl, author, date, source } = props;
    return (
        <div className="my-3 h-100">
            <div className="card news-card">
                <div style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    position: 'absolute',
                    right: '0'
                }}>
                    <span className="badge-source">
                        {source}
                    </span>
                </div>
                <img src={!iurl ? "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop" : iurl} className="card-img-top" alt="News thumbnail" />
                <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{title}</h5>
                    <p className="card-text flex-grow-1">{description}</p>
                    <div className="mt-3">
                        <p className="card-text"><small className="text-muted">By {!author ? "Unknown" : author} on {new Date(date).toLocaleDateString()}</small></p>
                        <a href={newsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-primary w-100">Read Full Article</a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NewsItem
