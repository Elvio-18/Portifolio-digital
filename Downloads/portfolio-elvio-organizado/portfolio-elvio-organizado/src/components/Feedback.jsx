'use client';

import { useEffect, useState } from 'react';

function Stars({ value, onSelect }) {
  return (
    <div className="fb-stars" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
      {[1, 2, 3, 4, 5].map((star) =>
        onSelect ? (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            aria-label={`${star} ${star === 1 ? 'estrela' : 'estrelas'}`}
            className={`fb-star-btn${star <= value ? ' on' : ''}`}
            onClick={() => onSelect(star)}
          >
            ★
          </button>
        ) : (
          <span key={star} className={star <= Math.round(value) ? 'on' : ''}>
            ★
          </span>
        ),
      )}
    </div>
  );
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function Feedback() {
  const [data, setData] = useState({ average: 0, count: 0, items: [] });
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    let cancelled = false;
    fetch('/api/feedback')
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && !json.error) setData(json);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (rating < 1 || rating > 5 || message.trim().length < 2 || status === 'sending') return;
    setStatus('sending');
    setErrorMsg('');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, rating, message }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Falha ao enviar.');
      setData(json);
      setRating(0);
      setName('');
      setMessage('');
      setStatus('sent');
    } catch (err) {
      setErrorMsg(err.message || 'Não foi possível enviar. Tente de novo.');
      setStatus('error');
    }
  }

  return (
    <section id="avaliacoes">
      <div className="wrap">
        <div className="sec-head reveal">
          <div>
            <div className="kicker">08 — Avaliações</div>
            <h2>O que acharam do portfólio?</h2>
          </div>
          <p>
            Visitou o site? Deixe uma nota de 1 a 5 estrelas e um feedback
            sobre o que achou — o que funcionou, o que pode melhorar.
          </p>
        </div>

        <div className="fb-grid">
          <div className="fb-summary reveal">
            {loading ? (
              <p className="fb-muted">Carregando avaliações…</p>
            ) : data.count === 0 ? (
              <>
                <div className="fb-avg">—</div>
                <Stars value={0} />
                <p className="fb-muted">
                  Ainda não há avaliações. Seja a primeira pessoa a avaliar.
                </p>
              </>
            ) : (
              <>
                <div className="fb-avg">
                  {String(data.average).replace('.', ',')}
                </div>
                <Stars value={data.average} />
                <p className="fb-muted">
                  {data.average.toFixed(1).replace('.', ',')} de 5 ·{' '}
                  {data.count} {data.count === 1 ? 'avaliação' : 'avaliações'}
                </p>
              </>
            )}

            <form className="fb-form" onSubmit={submit}>
              <label>
                Sua nota
                <Stars value={rating} onSelect={setRating} />
              </label>
              <label>
                Nome (opcional)
                <input
                  type="text"
                  value={name}
                  maxLength={60}
                  placeholder="Como você quer aparecer"
                  onChange={(event) => setName(event.target.value)}
                />
              </label>
              <label>
                Seu feedback
                <textarea
                  value={message}
                  maxLength={500}
                  rows={4}
                  required
                  minLength={2}
                  placeholder="O que você achou do site?"
                  onChange={(event) => setMessage(event.target.value)}
                />
              </label>
              <button
                className="btn btn-dark"
                type="submit"
                disabled={rating < 1 || message.trim().length < 2 || status === 'sending'}
              >
                {status === 'sending' ? 'Enviando…' : 'Enviar avaliação'}
              </button>
              {status === 'sent' && (
                <p className="fb-ok" role="status">
                  Obrigado! Sua avaliação foi publicada.
                </p>
              )}
              {status === 'error' && (
                <p className="fb-error" role="alert">
                  {errorMsg}
                </p>
              )}
            </form>
          </div>

          <div className="fb-list reveal">
            {data.items.length === 0 && !loading ? (
              <p className="fb-muted">
                Nenhum feedback por aqui ainda — o seu pode ser o primeiro.
              </p>
            ) : (
              data.items.map((item) => (
                <article className="fb-item" key={item.id}>
                  <div className="fb-item-head">
                    <strong>{item.name}</strong>
                    <span className="fb-item-stars">
                      {'★'.repeat(item.rating)}
                      {'☆'.repeat(5 - item.rating)}
                    </span>
                    <time>{formatDate(item.createdAt)}</time>
                  </div>
                  <p>{item.message}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
