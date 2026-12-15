import Card from '../component/card';
import '../css/home.css';

function Home() {
  return (
    <main className="demo-home" id="home">
      <section className="student-page-head">
        <h1>Student Information</h1>
        <p>Sample React component page refactored to reuse Card with props.</p>
      </section>

      <section className="student-card-wrap" id="cards">
        <Card name="Rutuja Deshmukh" rollNo="21" department="AI & Data Science" />
        <Card name="Kaveri Ahire" rollNo="22" department="AI & Data Science" />
        <Card name="Rajshree Patil" rollNo="23" department="AI & Data Science" />
      </section>
    </main>
  );
}

export default Home;
