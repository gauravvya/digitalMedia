import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const initialForm = {
  title: '',
  content: '',
  category: 'General'
};

const App = () => {
  const [form, setForm] = useState(initialForm);
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchNews = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/news');
      const payload = data?.data ?? data;
      const newsItems = Array.isArray(payload?.news)
        ? payload.news
        : Array.isArray(payload)
          ? payload
          : [];
      setNews(newsItems);
      setError('');
    } catch (err) {
      setError('Unable to load news right now.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const filteredNews = useMemo(() => {
    const value = search.toLowerCase();
    return news.filter((item) => {
      const title = item.title?.toLowerCase() || '';
      const content = item.content?.toLowerCase() || '';
      const category = item.category?.toLowerCase() || '';
      return title.includes(value) || content.includes(value) || category.includes(value);
    });
  }, [news, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/news', form);
      setForm(initialForm);
      fetchNews();
    } catch (err) {
      setError('Please fill all required fields.');
    }
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Mini News Posting Platform</p>
          <h1>Share breaking stories in seconds</h1>
          <p>Post a headline and article, then browse the latest updates with instant search.</p>
        </div>
      </header>

      <section className="card-grid">
        <form className="panel" onSubmit={handleSubmit}>
          <h2>Post News</h2>
          <label>
            Headline
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Enter headline" required />
          </label>
          <label>
            Content
            <textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} placeholder="Write your article" required />
          </label>
          <label>
            Category
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              <option>General</option>
              <option>Technology</option>
              <option>Business</option>
              <option>Sports</option>
              <option>World</option>
            </select>
          </label>
          <button type="submit">Publish</button>
        </form>

        <div className="panel">
          <div className="panel-header">
            <h2>Latest News</h2>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search news" />
          </div>

          {loading && <p className="state">Loading news...</p>}
          {error && <p className="state error">{error}</p>}

          {!loading && !error && filteredNews.length === 0 && <p className="state">No matching news yet.</p>}

          <div className="news-list">
            {filteredNews.map((item) => (
              <article key={item._id} className="news-card">
                <div className="news-meta">
                  <span>{item.category}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.content}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
