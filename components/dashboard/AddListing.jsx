"use client";
import Image from "next/image";
import React, { useState } from "react";
import DropdownSelect from "../common/DropDownSelect";
import ContactMap from "./Map";
import { BsCaretDownFill, BsCaretUpFill } from "react-icons/bs";

export default function AddListing() {
  const [isDragging, setIsDragging] = useState(false); // Track drag state
  const [suggestion, setSuggestion] = useState(false)

  const [images, setImages] = useState([
    "/assets/images/dashboard/thumb-media1.jpg",
    "/assets/images/dashboard/thumb-media2.jpg",
    "/assets/images/dashboard/thumb-media3.jpg",
    "/assets/images/dashboard/thumb-media4.jpg",
    "/assets/images/dashboard/thumb-media5.jpg",
  ]);

  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...images];
        newImages[index] = reader.result;
        setImages(newImages);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleDelete = (index) => {
    const newImages = images.filter((_, imgIndex) => imgIndex !== index);
    setImages(newImages);
  };
  const [images2, setImages2] = useState([
    "/assets/images/dashboard/thumb-media1.jpg",
    "/assets/images/dashboard/thumb-media2.jpg",
  ]);

  const handleImageChange2 = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newImages = [...images2];
        newImages[index] = reader.result;
        setImages2(newImages);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleDelete2 = (index) => {
    const newImages = images2.filter((_, imgIndex) => imgIndex !== index);
    setImages2(newImages);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).slice(0, 10 - images.length);
    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages((prevImages) => {
          const newImages = [...prevImages];
          newImages[prevImages.length + index] = reader.result;
          return newImages;
        });
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true); // Add border on drag
  };

  const handleDragLeave = () => {
    setIsDragging(false); // Remove border when dragging ends
  };
  return (
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="content-area">
            <main id="main" className="main-content">
              <div className="tfcl-dashboard">
                <h1 className="admin-title mb-3">Add listing</h1>
              
              
                <div className="tfcl-add-listing car-details">
                  <h3>Car details</h3>
                  <div className="form-group">
                    <label htmlFor="listing_title">Listing Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="listing_title"
                      placeholder="Enter title"
                      defaultValue=""
                    />
                  </div>

                  <div className="form-group">
                    <div 
                      className="dropdown custom-select-container"
                    >
                      <div 
                        className="w-full position-relative" 
                        style={{ maxWidth: '600px' }}
                      >
                        <label 
                          htmlFor="customInput" 
                          className="form-label"
                        >
                          Select or type an option
                        </label>
                        <div 
                          className="input-group"
                        >
                          <input 
                              type="text" 
                              className="form-control typein" id="customInput" placeholder="Click caret or type..."
                              style={{ borderColor: '#c9c6c6' }}
                              onClick={
                                () => {
                                  setSuggestion(!suggestion)
                                }
                              } 
                          />
                          <span 
                            className="input-group-text bg-secondary px-4"
                          >
                            { suggestion && <BsCaretDownFill color="white" onClick={() => { setSuggestion(false) }} /> }
                            { !suggestion && <BsCaretUpFill onClick={() => { setSuggestion(true) }} /> }
                          </span>
                        </div>
                        <div 
                          className='w-100 z-index-3 position-absolute'
                          style={{ zIndex: 99999999 }}
                        >
                          {
                            suggestion && 
                              <ul className="rounded-4 searchList" aria-labelledby="selectInput">
                                <li><a className="dropdown-item" href="#" data-value="lagos">Lagos</a></li>
                                <li><a className="dropdown-item" href="#" data-value="abuja">Abuja</a></li>
                                <li><a className="dropdown-item" href="#" data-value="london">London</a></li>
                                <li><a className="dropdown-item" href="#" data-value="new-york">New York</a></li>
                              </ul>
                          }
                        </div>

                      </div>
                    </div>
                  </div>

                  <div className="form-group-4">
                    <div className="form-group">
                      <label htmlFor="listing_title">Model *</label>

                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Type *</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Years *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Years"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Condition *</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Condition"
                        defaultValue=""
                      />
                    </div>
                  </div>
                  <div className="form-group-4">
                    <div className="form-group">
                      <label htmlFor="listing_title">Stock Number</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Enter number"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">VIN Number</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Enter VIN"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Mileage</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Enter mileage"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Transmission</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                  </div>
                  <div className="form-group-4">
                    <div className="form-group">
                      <label htmlFor="listing_title">Driver Type</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Engine Size</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Enter engine"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Cylinders</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Fuel Type</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                  </div>
                  <div className="form-group-4">
                    <div className="form-group">
                      <label htmlFor="listing_title">Doors</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Color</label>
                      <input
                        type="text"
                        className="form-control"
                        name="listing_title"
                        placeholder="Enter color"
                        defaultValue=""
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">Seats</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="listing_title">City MPG</label>
                      <DropdownSelect
                        addtionalParentClass="form-control"
                        defaultOption={"Select"}
                        options={["Sample Data 1", "Sample Data 2"]}
                      />
                    </div>
                  </div>
                  {/* <div className="form-group mb-0">
                    <label htmlFor="listing_title">Description</label>
                    <textarea
                      name=""
                      id=""
                      placeholder="Your description"
                      defaultValue={""}
                    />
                  </div> */}
                </div>
                {/* <div className="tfcl-add-listing car-features">
                  <h3>Safety features</h3>
                  <div className="group-features-5">
                    <div className="group-features">
                      <h6>Request Price Label</h6>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>A/C: Front</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Backup Camera</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Cruise Control</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Navigation</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Power Locks</label>
                      </div>
                    </div>
                    <div className="group-features">
                      <h6>Entertainment</h6>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Audio system</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Touchscreen display</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>GPS navigation</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Phone connectivity</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>In-car Wi-Fi</label>
                      </div>
                    </div>
                    <div className="group-features">
                      <h6>Safety</h6>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Anti-lock brake system (ABS):</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Electronic stability control (ESC)</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Brake assist (BA)</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Airbags</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Blind spot monitoring system (BSM)</label>
                      </div>
                    </div>
                    <div className="group-features">
                      <h6>Interior</h6>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Premium leather seats</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Wood trim</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Mini bar</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Rear seat ventilation system</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Large infotainment screen</label>
                      </div>
                    </div>
                    <div className="group-features">
                      <h6>Exterior</h6>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Chrome-plated grill</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Smart headlight cluster</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Premium wheels</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>Body character lines</label>
                      </div>
                      <div className="parent-item group-checkbox">
                        <input className="form-check-input" type="checkbox" />
                        <label>High-quality paint</label>
                      </div>
                    </div>
                  </div>
                </div> */}
                   
                <div className="group-button-submit">
                  <button className="pre-btn">List Now</button>
                  <button className="second-btn">Save &amp; Preview</button>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}
