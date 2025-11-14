import React from 'react';
const crewImages = ['crew1.jpg', 'crew2.jpg', 'crew3.jpg', 'crew4.jpg', 'crew5.jpg', 'crew6.jpg'];
const crewNames = [
  'Mouhamed Amine Mouafak',
  'Ghassen Harzzi',
  'issa houa',
  'wissem kouki',
  'Youssef Ben Mouhamed',
  'Dhia Sta',
];

export default function Crew() {
  return (
    <section className="container my-5">
      <h2 className="text-success">Meet the Crew</h2>
      <div  className="row">
        {crewImages.map((img, i) => (
          <div className="col-md-3 mb-3" key={i}>
            <figure className="m-0">
              <img src={`/images/${img}`} alt={crewNames[i] || `Crew ${i + 1}`} className="img-fluid rounded" />
              <figcaption className="text-center mt-2">{crewNames[i]}</figcaption>
            </figure>
          </div>
        ))}
      </div>
    </section>
  );
}
