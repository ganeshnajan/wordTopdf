import React, { useState } from "react";
import { FaFileWord } from "react-icons/fa6";
import axios from "axios";

function Home() {
    const [selectedFile, setSelectedFile] = useState(null);
    const [convert, setConvert] = useState("");
    const [downloadError, setDownloadError] = useState("");
    const [loading, setLoading] = useState(false); 

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!selectedFile) {
            setConvert("Please select a file");
            return;
        }

        setLoading(true); 
        setConvert("");
        setDownloadError("");

        const formData = new FormData();
        formData.append("file", selectedFile);

        try {
            const response = await axios.post(
                "http://localhost:3000/convertFile",
                formData,
                { responseType: "blob" }
            );

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute(
                "download",
                selectedFile.name.replace(/\.[^/.]+$/, "") + ".pdf"
            );
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);

            setSelectedFile(null);
            setConvert("File Converted Successfully");
        } catch (error) {
            if (error.response && error.response.status === 400) {
                setDownloadError("Error occurred: " + error.response.data.message);
            } else {
                setDownloadError("Something went wrong. Try again.");
            }
        } finally {
            setLoading(false); 
        }
    };

    return (
        <div className="w-full px-6 py-3 md:px-40 bg-gray-900">
            <div className="flex h-screen items-center justify-center">
                <div className="border-2 border-dashed px-4 py-2 md:px-8 md:py-6 border-indigo-400 rounded-lg shadow-lg">
                    <h1 className="text-3xl font-bold text-center mb-4 text-white">
                        Convert Word to PDF Online
                    </h1>
                    <p className="text-sm text-center mb-5 text-white">
                        Easily convert Word documents to PDF format online, without having
                        to install any software.
                    </p>

                    <div className="flex flex-col items-center space-y-4">
                        <input
                            type="file"
                            accept=".doc,.docx"
                            onChange={handleFileChange}
                            className="hidden"
                            id="FileInput"
                        />
                        <label
                            htmlFor="FileInput"
                            className="w-full flex items-center justify-center px-4 py-6 bg-blue-700 text-white rounded-lg shadow-lg cursor-pointer hover:border-2 border-amber-100"
                        >
                            <FaFileWord className="text-3xl mr-3" />
                            <span className="text-2xl mr-2 ">
                                {selectedFile ? selectedFile.name : "Choose File"}
                            </span>
                        </label>

                        <button
                            onClick={handleSubmit}
                            disabled={!selectedFile || loading}
                            className="flex items-center justify-center gap-2 text-white bg-blue-500 hover:bg-blue-700 cursor-pointer disabled:bg-gray-400 disabled:pointer-events-none duration-300 font-bold px-4 py-2 rounded-lg"
                        >
                            {loading ? (
                                <>
                                    <svg
                                        className="animate-spin h-5 w-5 text-white"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        ></circle>
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                        ></path>
                                    </svg>
                                    Converting...
                                </>
                            ) : (
                                "Convert File"
                            )}
                        </button>

                        {convert && (
                            <div className="text-green-500 text-center">{convert}</div>
                        )}
                        {downloadError && (
                            <div className="text-red-500 text-center">{downloadError}</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
