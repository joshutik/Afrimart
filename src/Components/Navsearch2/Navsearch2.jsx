import { useState, useRef } from "react";
import { BsMic, BsCamera, BsSearch, BsCart, } from "react-icons/bs";
import { IoIosHeartEmpty } from "react-icons/io";
import { MdOutlinePersonOutline } from "react-icons/md";


const styles = {
    wrapper: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        border: "1px solid #ccc",
        padding: "10px 14px",
        borderRadius: "30px",
        maxWidth: "500px",
    },
    input: {
        flex: 1,
        border: "none",
        outline: "none",
        fontSize: "16px",
    },
    icon: {
        cursor: "pointer",
        fontSize: "18px",
    },
};

const SearchBar = () => {
    const [query, setQuery] = useState("");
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
            <div className="container">
                <div className="row align-items-center py-2">
                    <div className="col-lg-3 col-md-4 col-sm-12">
                        <h4 className="logo-1">My-Afrimart</h4>
                        <p className="">
                            Market Don reach House
                        </p>
                    </div>
                    <div className="col-lg-6 col-md-4 col-sm-12">

                        <div style={styles.wrapper}>
                            <BsSearch />

                            <input
                                type="text"
                                placeholder="Wetin you wan buy today? Search tomatoes,fish,yam"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                style={styles.input}
                            />

                            <BsMic style={styles.icon} onClick={startVoiceSearch} />
                            <BsCamera style={styles.icon} onClick={openCamera} />

                            <input
                                type="file"
                                accept="image/*"
                                capture="environment"
                                ref={fileInputRef}
                                onChange={handleImage}
                                hidden
                            />
                        </div>
                    </div>

                    <div className="col-lg-3 col-md-4 col-sm-12">
                        <div className="d-flex justify-content-end align-items-center gap-4">
                            <div>
                                <IoIosHeartEmpty size={24} />
                            </div>
                            <div>
                                <BsCart size={24} />
                            </div>
                            <div>
                                <MdOutlinePersonOutline size={24} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Navsearch2 ;

