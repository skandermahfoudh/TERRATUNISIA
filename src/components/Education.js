import React from 'react';
const activityImages = ['children_activity1.png', 'children_activity2.png'];
export default function Education() {
  return (
    <section className="container my-5 bg-light p-4 rounded">
      <h2 className="text-success">Eco-Education in Action</h2>
      <h4>
        Children learn about recycling, biodiversity, and sustainability through hands-on activities.
      </h4>
      <div className="row">
        {activityImages.map((img, i) => (
          <div className="col-md-6 mb-3" key={i}>
            <img src={`/images/${img}`} alt={`Activity ${i + 1}`} className="img-fluid rounded" />
          </div>
        ))}
      </div>
    </section>
  );
}
