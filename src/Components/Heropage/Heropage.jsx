// import React from 'react'
import { LuPhoneCall } from "react-icons/lu";
import { RxDotFilled } from "react-icons/rx";
import { TbStarFilled } from "react-icons/tb";
import img1 from "../../assets/pickup.png";
import img2 from '../../assets/quality.png';
import img3 from '../../assets/timing.png';
import heroimg from '../../assets/hero-img1.jpg';
import beaverage from '../../assets/beavrage.jpg';
import fish from '../../assets/fish.jpg';

import { useState } from "react";

const Heropage = () => {

    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    // const handleSubmit = (e) = () => {
    //     e.preventDefault();

    //     if (!comment.trim()) return;

    //     setComments([comment, ...comments]); // latest comment first
    //     setComment("");
    // }
    return (
        <div className='container-fluid hero-bg py-5 my-5'>
            <div className="container py-5">
                <div className="row py-5">
                    <div className="col-lg-7 col-md-6 col-sm-12">
                        <div className="hero-text">
                            <span className=" rounded-pill 
  px-2 px-md-3 
  py-1 py-md-2 
  fs-6 fs-md-4 fs-lg-3 
  mb-3 mb-md-4  p avialability">
                                <RxDotFilled className="success " /> Fresh market item available now
                            </span>
                            <h1 className='fw-bold display-3 display-md-5 display-lg-2 my-4'>Your Local Market <span className="hero-header2">Done Reach House!</span></h1>
                            <p className='mb-4'>
                                Fresh tomatoes, yam, fish, live goat - everything from market straight to our door. No wahala, no queue. Just fresh food
                            </p>
                            {/* <button className='btn btn-warning rounded-pill me-4 start_shooping px-4 py-2 fw-bold text-light'>Start shopping</button>
                            <button className='btn btn-outline-light px-4 rounded-pill py-2'><LuPhoneCall /> 08108391987</button> */}

                            <div className="d-flex flex-column flex-sm-row gap-3">
                                <button className="btn btn-warning start_shooping rounded-pill px-4 py-2 fw-bold text-light">
                                    Start shopping
                                </button>
                                <button className="btn btn-outline-light rounded-pill px-4 py-2">
                                    <LuPhoneCall /> 08108391987
                                </button>
                            </div>

                            <div className="container my-4">
                                <div className="row justify-content-center text-center text-md-start">
                                    <div className="col-lg-4 col-md-4 col-sm-12 text-center mt-4">
                                        <div className="d-flex  align-items-center justify-content-center gap-1">
                                            <img src={img1} alt="" className="img-fluid" />
                                            <div className="d-flex flex-column text-start mt-2">
                                                <p className="text-light">
                                                    Pick this Morning!<br></br>
                                                    <span className="same-text">Same day</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-4 col-sm-12 text-center mt-4">
                                        <div className="d-flex align-items-center justify-content-center gap-1">
                                            <img src={img2} alt="" className="img-fluid" />
                                            <div className="d-flex flex-column text-start mt-2">
                                                <p className="text-light">
                                                    Quality Check<br></br>
                                                    <span className="same-text">Photo approval</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-4 col-md-4 col-sm-12 text-center mt-4">
                                        <div className="d-flex  align-items-center justify-content-center gap-1">
                                            <img src={img3} alt="" className="img-fluid" />
                                            <div className="d-flex flex-column text-start mt-2">
                                                <p className="text-light">
                                                    24/7 Support<br></br>
                                                    <span className="same-text">Always ready</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>


                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5 col-md-6 col-sm-12">
                        <div className="hero-image text-center position-relative d-none d-lg-block">
                            {/* this is the large screen */}
                            <img src={heroimg} alt="" className="img-fluid rounded-5" />
                            <div className=" text-start mt-4 w-50 position-absolute top-0 start-100 translate-middle">
                                <p className="notice-badge text-light d-inline-block px-3 py-2 rounded-3">
                                    <span className="display-4 fw-bold">50k+<br /></span>
                                    <span className="fs-5 py-0 my-0">Happy Customers</span>

                                </p>
                            </div>
                        </div>
                        <div className="hero-image text-center position-relative d-block d-lg-none">
                            {/* this is for small screen */}
                            <img src={heroimg} alt="" className="img-fluid rounded-5" />
                            <div className="position-absolute top-50 start-50 translate-middle">
                                <p className="notice-badge text-light d-inline-block px-3 py-2 rounded-3">
                                    <span className="display-4 fw-bold">50k+<br /></span>
                                    <span className="fs-5 py-0 my-0">Happy Customers</span>

                                </p>
                            </div>
                        </div>
                        <div className="row mt-5">
                            <div className="col-lg-6 col-md-6 col-sm-12 ">
                                <div className="text-center position-relative d-none d-lg-block">
                                    {/* for large screen */}
                                    <img src={beaverage} alt="" className="img-fluid rounded-5" />
                                    <div className="position-absolute top-100 start-0 end-100 translate-middle w-75 p-2 ms-5 ">
                                        <div>
                                            <TbStarFilled className="text-warning fs-4" />
                                        </div>
                                        <p className="bg-light w-100 py-3 rounded-3">

                                            “This tomato soft well
                                            well! Na so so fresh
                                            things dem dey bring”
                                            “{comments[0]}”
                                        </p>

                                    </div>
                                </div>
                                <div className="text-center position-relative d-block d-lg-none">
                                    {/* for small screen   */}
                                    <img src={beaverage} alt="" className="img-fluid rounded-5" />
                                    <div className="position-absolute top-50 start-50 translate-middle ">
                                        <div className="d-flex justify-content-center mb-2">
                                          <i class="bi bi-star-fill"></i>
                                        </div>
                                        <p className="bg-light w-100 py-3 px-3  rounded-3">

                                            “This tomato soft well
                                            well! Na so so fresh
                                            things dem dey bring”
                                            “{comments[0]}”
                                        </p>
                                        <p>

                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-md-6 col-sm-12 mt-4 mt-md-0">
                                <img src={fish} alt="" className="img-fluid rounded-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Heropage