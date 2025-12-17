// import { useState, useRef } from "react";
// import { BiColor } from "react-icons/bi";
// import { BsMic, BsCamera, BsSearch, BsCart, } from "react-icons/bs";
// import { IoIosHeartEmpty } from "react-icons/io";
// import { MdOutlinePersonOutline } from "react-icons/md";




// const Navsearch = () => {
//     const [query, setQuery] = useState("");
//     const [menuOpen, setMenuOpen] = useState(false);
//     const fileInputRef = useRef(null);

//     // 🎤 Voice Search
//     const startVoiceSearch = () => {
//         if (!("webkitSpeechRecognition" in window)) {
//             alert("Voice search not supported in this browser");
//             return;
//         }

//         const recognition = new window.webkitSpeechRecognition();
//         recognition.lang = "en-US";
//         recognition.start();

//         recognition.onresult = (event) => {
//             const voiceText = event.results[0][0].transcript;
//             setQuery(voiceText);
//         };
//     };

//     // 📸 Image Capture
//     const openCamera = () => {
//         fileInputRef.current.click();
//     };

//     const handleImage = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             console.log("Captured image:", file);
//             // Send image to backend / AI / search API here
//         }
//     };

//     return (
//         <div>
//             <nav className="navbar navbar-expand-lg navbar-lightp-3 fixed-top w-100 bg-white shadow-sm">
//                 <div className="container-fluid px-3 bg-light">
//                     <div className="container">
//                         <div className="row align-items-center gy-3">
//                             <div className="col-lg-3 col-md-12 text-center text-lg-start">
//                                 <h4 className="logo-1">My-Afrimart</h4>
//                                 <p className="text-muted">
//                                     Market Don reach House
//                                 </p>
//                             </div>
//                             {/* Hamburger button */}
//                             <button
//                                 className="navbar-toggler"
//                                 type="button"
//                                 onClick={() => setMenuOpen(!menuOpen)}
//                             >
//                                 <span className="navbar-toggler-icon"></span>
//                             </button>

//                             {/* Collapsible menu */}
//                             <div
//                                 className={`collapse navbar-collapse ${menuOpen ? "show" : ""}`}
//                             ></div>
//                             <div className="col-lg-6 col-md-12">

//                                 <div className="search-wrapper mx-auto">
//                                     <BsSearch className="search-icon" />

//                                     <input
//                                         type="text"
//                                         placeholder="Wetin you wan buy today? Search tomatoes,fish,yam"
//                                         value={query}
//                                         onChange={(e) => setQuery(e.target.value)}

//                                     />

//                                     <BsMic className="search-icon" onClick={startVoiceSearch} />
//                                     <BsCamera className="search-icon" onClick={openCamera} />

//                                     <input
//                                         type="file"
//                                         accept="image/*"
//                                         capture="environment"
//                                         ref={fileInputRef}
//                                         onChange={handleImage}
//                                         hidden
//                                     />
//                                 </div>
//                             </div>

//                             <div className="col-lg-3 col-md-12">
//                                 <div className="d-flex justify-content-lg-end justify-content-center align-items-center gap-3 flex-wrap ">

//                                     <div className="me-3">
//                                         <button className="position-relative border-0" background="none">
//                                             <BsCart size={24} />
//                                             <span class="position-absolute top-0 start-100 translate-middle badge notice-badge rounded-pill  ">
//                                                 3
//                                                 <span class="visually-hidden">unread messages</span>
//                                             </span>
//                                         </button>
//                                     </div>
//                                     <div>
//                                         <button className="btn btn-outline-success rounded-pill py-2 px-3 fw-bold sign-upbtn d-flex  align-items-center gap-1">
//                                             <MdOutlinePersonOutline className="fs-4" />
//                                             <span className=" d-sm-inline">Sign up</span>
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </nav>
//         </div>
//     );
// };

// export default Navsearch;


import { useState, useRef } from "react";
import { BiColor } from "react-icons/bi";
import { BsMic, BsCamera, BsSearch, BsCart, } from "react-icons/bs";
import { IoIosHeartEmpty } from "react-icons/io";
import { MdOutlinePersonOutline } from "react-icons/md";




const Navsearch = () => {
    const [query, setQuery] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);
    const fileInputRef = useRef(null);

    // 🎤 Voice Search
    const startVoiceSearch = () => {
        if (!("webkitSpeechRecognition" in window)) {
            alert("Voice search not supported in this browser");
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.lang = "en-US";
        recognition.start();

        recognition.onresult = (event) => {
            const voiceText = event.results[0][0].transcript;
            setQuery(voiceText);
        };
    };

    // 📸 Image Capture
    const openCamera = () => {
        fileInputRef.current.click();
    };

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            console.log("Captured image:", file);
            // Send image to backend / AI / search API here
        }
    };

    return (
        <div>
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container">
                    <a class="navbar-brand" href="#">
                        <h4 className="logo-1">My-Afrimart</h4>
                        <p className="text-muted">
                            Market Don reach House
                        </p>
                    </a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                            <div className="search-wrapper mx-auto">
                                <BsSearch className="search-icon" />

                                <input
                                    type="text"
                                    placeholder="Wetin you wan buy today? Search tomatoes,fish,yam"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}

                                />

                                <BsMic className="search-icon" onClick={startVoiceSearch} />
                                <BsCamera className="search-icon" onClick={openCamera} />

                                <input
                                    type="file"
                                    accept="image/*"
                                    capture="environment"
                                    ref={fileInputRef}
                                    onChange={handleImage}
                                    hidden
                                />
                            </div>
                        </ul>
                        <div>
                            <div className="d-flex justify-content-lg-end justify-content-center align-items-center gap-3 flex-wrap ">

                                    <div className="me-3">
                                        <button className="position-relative border-0" background="none">
                                            <BsCart size={24} />
                                            <span class="position-absolute top-0 start-100 translate-middle badge notice-badge rounded-pill  ">
                                                3
                                                <span class="visually-hidden">unread messages</span>
                                            </span>
                                        </button>
                                    </div>
                                    <div>
                                        <button className="btn btn-outline-success rounded-pill py-2 px-3 fw-bold sign-upbtn d-flex  align-items-center gap-1">
                                            <MdOutlinePersonOutline className="fs-4" />
                                            <span className=" d-sm-inline">Sign up</span>
                                        </button>
                                    </div>
                                </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    );
};

export default Navsearch;



