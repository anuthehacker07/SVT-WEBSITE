import aari from "../assets/images/aarriwrk.jpeg";
import embroidery from "../assets/images/embro.jpeg";
import frock from "../assets/images/frock.jpeg";
import pattern from "../assets/images/pattern.jpeg";
import partybl from "../assets/images/partybl.jpeg";
import pattupavadai from "../assets/images/pattupavadai.jpeg";

function Models() {
  return (
    <section className="models-section" styles={{ backgroundColor: "#f4c6d8" }}>
      <h2 className="models-title">Our Dress Models</h2>

      <div className="models-container">
        <div className="model-card">
          <img src={aari} alt="Aari Work Blouse" width={500}/>
          <p>Aari Work Blouse</p>
        </div>

        <div className="model-card">
          <img src={embroidery} alt="Embroidery Blouse" width={500}/>
          <p>Embroidery Blouse</p>
        </div>
         <div className="model-card">
          <img src={pattern} alt="Pattern Blouse" width={500}/>
          <p>Pattern Blouse</p>
        </div>
       
        <div className="model-card">
          <img src={partybl} alt="Party Wear Blouse" width={500}/>
          <p>Party Wear Blouse</p>
        </div>
         <div className="model-card">
          <img src={pattupavadai} alt="Pattu Pavadai" width={500}/>
          <p>Pattu Pavadai</p>
        </div>
         
        <div className="model-card">
          <img src={frock} alt="Frock Dress" width={500}/>
          <p>Frock Dress</p>
        </div>
      </div>
    </section>
       
  );
}

export default Models;