import { useEffect, useState } from "react";

function TempleForm({ fetchTemples, editTemple, setEditTemple }) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    deity: "",
    history: "",
    timings: "",
    category: "",
    abhishekDetails: "",
    poojaDetails: "",
    bhandaraYatraDetails: "",
    bhojanPrasadi: ""
  });

  const [trustees, setTrustees] = useState([
    { name: "", position: "", contact: "" }
  ]);

  const [image, setImage] = useState(null);
  const [gallery, setGallery] = useState([]);

  // ✅ Load edit data safely
  useEffect(() => {
    if (editTemple) {
      setFormData({
        name: editTemple.name || "",
        location: editTemple.location || "",
        deity: editTemple.deity || "",
        history: editTemple.history || "",
        timings: editTemple.timings || "",
        category: editTemple.category || "",
        abhishekDetails: editTemple.abhishekDetails || "",
        poojaDetails: editTemple.poojaDetails || "",
        bhandaraYatraDetails: editTemple.bhandaraYatraDetails || "",
        bhojanPrasadi: editTemple.bhojanPrasadi || ""
      });

      setTrustees(
        editTemple.trustees && editTemple.trustees.length > 0
          ? editTemple.trustees
          : [{ name: "", position: "", contact: "" }]
      );
    }
  }, [editTemple]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleTrusteeChange = (i, e) => {
    const newTrustees = [...trustees];
    newTrustees[i][e.target.name] = e.target.value;
    setTrustees(newTrustees);
  };

  const addTrustee = () => {
    setTrustees([...trustees, { name: "", position: "", contact: "" }]);
  };

  // ✅ Main image (single)
  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  // ✅ Folder upload (gallery)
  const handleGalleryChange = (e) => {
    setGallery(e.target.files); // this will contain all files from folder
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const data = new FormData();

    Object.keys(formData).forEach((key) =>
      data.append(key, formData[key])
    );

    data.append("trustees", JSON.stringify(trustees));

    if (image) data.append("image", image);

    // append all folder files
    for (let i = 0; i < gallery.length; i++) {
      data.append("gallery", gallery[i]);
    }

    const url = editTemple
      ? `http://localhost:5000/api/temples/${editTemple._id}`
      : "http://localhost:5000/api/temples";

    const method = editTemple ? "PUT" : "POST";

    await fetch(url, {
      method,
      body: data
    });

    alert(editTemple ? "Temple Updated Successfully" : "Temple Added Successfully");

    setEditTemple(null);
    fetchTemples();
  };

  return (
    <form className="card p-4 shadow mb-4" onSubmit={submitHandler}>
      <h4>{editTemple ? "Edit Temple" : "Add Temple"}</h4>

      <input className="form-control mb-2" name="name" placeholder="Temple Name" value={formData.name} onChange={handleChange} />
      <input className="form-control mb-2" name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
      {/* 🌍 NEW LOCATION COORDINATES */}
      <input
        type="number"
        step="any"
        className="form-control mb-2"
        name="latitude"
        placeholder="Latitude (e.g. 21.1458)"
        value={formData.latitude}
        onChange={handleChange}
      />

      <input
        type="number"
        step="any"
        className="form-control mb-2"
        name="longitude"
        placeholder="Longitude (e.g. 79.0882)"
        value={formData.longitude}
        onChange={handleChange}
      />
      
      <input className="form-control mb-2" name="deity" placeholder="Deity" value={formData.deity} onChange={handleChange} />
      {/* ✅ CATEGORY DROPDOWN */}
      <select
        className="form-control mb-2"
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
      >
        <option value="">Select Category</option>
        <option value="Hindu">Hindu Temple</option>
        <option value="Jain">Jain Temple</option>
        <option value="Masjid">Masjid</option>
        <option value="Church">Church</option>
        <option value="Buddha">Buddha Stupa</option>
        <option value="Shikh">Gurudwara</option>
      </select>

      <textarea className="form-control mb-2" name="history" placeholder="Short Information" value={formData.history} onChange={handleChange} />
      <input className="form-control mb-2" name="timings" placeholder="Timings" value={formData.timings} onChange={handleChange} />

      <textarea className="form-control mb-2" name="abhishekDetails" placeholder="Abhishek Details" value={formData.abhishekDetails} onChange={handleChange} />
      <textarea className="form-control mb-2" name="poojaDetails" placeholder="Pooja Details" value={formData.poojaDetails} onChange={handleChange} />
      <textarea className="form-control mb-2" name="bhandaraYatraDetails" placeholder="Major Festivals" value={formData.bhandaraYatraDetails} onChange={handleChange} />
      <textarea className="form-control mb-2" name="bhojanPrasadi" placeholder="Bhojan Prasadi" value={formData.bhojanPrasadi} onChange={handleChange} />

      <h5>Trustees</h5>
      {trustees.map((t, i) => (
        <div className="row mb-2" key={i}>
          <div className="col">
            <input className="form-control" name="name" placeholder="Name" value={t.name} onChange={(e) => handleTrusteeChange(i, e)} />
          </div>
          <div className="col">
            <input className="form-control" name="position" placeholder="Position" value={t.position} onChange={(e) => handleTrusteeChange(i, e)} />
          </div>
          <div className="col">
            <input className="form-control" name="contact" placeholder="Contact" value={t.contact} onChange={(e) => handleTrusteeChange(i, e)} />
          </div>
        </div>
      ))}

      <button type="button" className="btn btn-secondary mb-3" onClick={addTrustee}>
        Add Trustee
      </button>

      {/* ✅ Main Image */}
      <label className="fw-bold">Temple Main Image</label>
      <input
        type="file"
        className="form-control mb-3"
        accept="image/*"
        onChange={handleImageChange}
      />

      {/* ✅ Folder Upload for Gallery */}
      <label className="fw-bold">Temple Gallery Folder (Photos & Videos)</label>
      <input
        type="file"
        className="form-control mb-3"
        webkitdirectory="true"
        directory="true"
        multiple
        onChange={handleGalleryChange}
      />

      <button className="btn btn-success w-100">
        {editTemple ? "Update Temple" : "Save Temple"}
      </button>
    </form>
  );
}

export default TempleForm;
