import React from "react";
import PathologyServiceCard from "../PathologyPage/PathologyService/PathologyServiceCard";

const XrayPageService = () => {
  return (
    <div className="pathologyService">
      <PathologyServiceCard
        head="Chest X-Ray"
        img="https://nisargadiagnostics.com/wp-content/uploads/2023/12/Dating-Scan.png"
        para="A chest X-Ray in Rajajinagar, Bangalore is one of the most common types of X-rays performed, helping to diagnose conditions such as pneumonia, tuberculosis, and lung cancer. It’s also used to evaluate the heart and blood vessels, making it a critical tool in assessing overall health."
      />
      <PathologyServiceCard
        head="Bone X-Ray"
        img="https://nisargadiagnostics.com/wp-content/uploads/2023/12/NT-Scan-New.png"
        para="If you’ve suffered a fracture or are experiencing bone pain, our X-Ray in Rajajinagar, Bangalore offers detailed imaging of bones, helping doctors assess the extent of the injury and plan appropriate treatment. Bone X-rays are also used to diagnose conditions such as arthritis and osteoporosis."
      />
      <PathologyServiceCard
        head="Abdominal X-Ray"
        img="https://nisargadiagnostics.com/wp-content/uploads/2023/12/Anomaly-Scan.png"
        para="For those experiencing digestive issues, an abdominal X-Ray in Rajajinagar, Bangalore can help identify blockages, kidney stones, or other issues affecting the stomach, intestines, and other abdominal organs."
      />
      <PathologyServiceCard
        head="Dental X-Ray"
        img="https://nisargadiagnostics.com/wp-content/uploads/2023/12/Fetal-Echo.png"
        para="Dental X-rays are essential for identifying cavities, tooth infections, and other oral health concerns. Our X-Ray in Rajajinagar, Bangalore services include specialized dental imaging to assist in comprehensive oral care."
      />
      <PathologyServiceCard
        head="Joint X-Ray"
        img="https://nisargadiagnostics.com/wp-content/uploads/2023/12/Fetal-Well-being.png"
        para="Whether you’re dealing with a sports injury or chronic joint pain, a joint X-Ray in Rajajinagar, Bangalore provides detailed images that help diagnose conditions such as dislocations, arthritis, and ligament damage."
      />
    </div>
  );
};

export default XrayPageService;
