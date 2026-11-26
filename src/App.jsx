import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import { useEffect, useState } from 'react';

// Image na ho ya kharab ho to ye placeholder dikhega (internet ki zaroorat nahi)
const FALLBACK_IMG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250'>
            <rect width='100%' height='100%' fill='#e9ecef'/>
            <text x='50%' y='50%' fill='#6c757d' font-size='20' font-family='Arial'
                  text-anchor='middle' dominant-baseline='middle'>No Image</text>
        </svg>`
    );

function News() {

    // CHANGE 1: news ki starting value khali array [] hai (pehle undefined thi)
    const [news, setNews] = useState([]);
    const [isloading, setIsloading] = useState(true);
    // CHANGE 2: error dikhane ke liye naya state
    const [error, setError] = useState(null);

    const getnews = async () => {
        // CHANGE 3: try / catch / finally add kiya
        try {
            // CHANGE 4: API key .env se aa rahi hai + language=en
            const response = await fetch(
                `https://newsdata.io/api/1/latest?apikey=${import.meta.env.VITE_NEWS_API_KEY}&language=en`
            );

            if (!response.ok) {
                throw new Error("API request failed");
            }

            const data = await response.json();

            // CHANGE 5: sirf articles ki array save ki (data.results)
            setNews(data.results || []);
        } catch (err) {
            console.error("MY CATCH ERROR: ", err);
            setError("News load nahi ho saki. Thori der baad dobara try karein.");
        } finally {
            // success ho ya error, loading band ho jaye
            setIsloading(false);
        }
    };

    useEffect(() => {
        getnews();
    }, []);

    if (isloading) {
        return (
            <div>
                <h1 className='text-center mt-5'> Loading....</h1>
            </div>
        )
    }

    // CHANGE 6: error aaye to message dikhao
    if (error) {
        return (
            <div>
                <h3 className='text-center mt-5 text-danger'>{error}</h3>
            </div>
        )
    }

    return (
        <>
            <section>

                <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                    <div className="container">
                        <a className="navbar-brand" href="#">DailyNews</a>

                        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
                            <span className="navbar-toggler-icon"></span>
                        </button>

                        <div className="collapse navbar-collapse" id="menu">
                            <ul className="navbar-nav ms-auto">
                                <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
                                <li className="nav-item"><a className="nav-link" href="#">World</a></li>
                                <li className="nav-item"><a className="nav-link" href="#">Sports</a></li>
                                <li className="nav-item"><a className="nav-link" href="#">Technology</a></li>
                                <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                </nav>

                <div className="hero">
                    <h1>Today's Top News</h1>
                </div>

                <div className="container mt-5">
                    <div className="row g-4">
                        {
                            // CHANGE 7: news.results.map ki jagah ab seedha news.map
                            news.map((data) => (
                                // CHANGE 8: har card par unique key
                                <div className="col-md-4" key={data.article_id}>
                                    <div className="card news-card">

                                        {/* CHANGE 9: image na ho ya kharab ho to placeholder */}
                                        <img
                                            src={data.image_url || FALLBACK_IMG}
                                            alt={data.title}
                                            className="card-img-top"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = FALLBACK_IMG;
                                            }}
                                        />

                                        <div className="card-body">
                                            <h5 className="card-title">{data.title}</h5>
                                            {/* CHANGE 10: description null ho to default text */}
                                            <p className="card-text">
                                                {data.description || "No description available."}
                                            </p>
                                            {/* CHANGE 11: Read More ab asli article khulta hai (naye tab mein) */}
                                            <a
                                                href={data.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-primary"
                                            >
                                                Read More
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>

                <footer>
                    <p>© 2026 DailyNews | All Rights Reserved</p>
                </footer>

            </section>
        </>
    )
}

export default News;
