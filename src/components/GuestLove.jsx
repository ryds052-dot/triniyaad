const reviews = [
  { quote: 'Don’t waste your time anywhere else. Best place I visited for food, drinks and music in Kingston. The vibes are immaculate.', author: 'Jose L' },
  { quote: 'The food was amazing and very affordable for so much food. This spot is definitely worth checking out!', author: 'Mellionie N' },
  { quote: 'This is the place to be in Kingston. Good music, food and drinks. We loved it sooo much!', author: 'Tabita G' },
];

const GuestLove = () => (
  <section className="love" aria-label="Guest reviews">
    <p className="love-score"><b>4.7</b><span>out of 5<br />from guests</span></p>
    <div className="love-quotes">
      {reviews.map((review) => (
        <blockquote key={review.author}>
          <p>{review.quote}</p>
          <footer>{review.author}</footer>
        </blockquote>
      ))}
    </div>
  </section>
);

export default GuestLove;
