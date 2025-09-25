/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import { FaFileWord } from "react-icons/fa6";
import axios from "axios";

function Home() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [convert, setConvert] = useState("");
  const [downloadError, setDownloadError] = useState("");

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };
  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!selectedFile) {
      setConvert("Please select a file");
      return;
    }
    const formData = new FormData();
    formData.append("file", selectedFile);
    try {
      const response = await axios.post(
        "http://localhost:3000/convertFile",
        formData,
        {
          responseType: "blob",
        }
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
      setDownloadError("");
      setConvert("File Converted Successfully");
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setDownloadError("Error occurred: " + error.response.data.message);
      } else {
        setConvert("");
      }
    }
  };
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-200 via-indigo-200 to-pink-100">
      <div className="backdrop-blur-xl bg-white/90 border border-blue-300 shadow-2xl rounded-3xl px-6 py-12 sm:px-12 md:px-20 md:py-16 flex flex-col items-center max-w-xl w-full relative">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-5 sm:mb-7 tracking-tight text-gray-900 max-w-[90%] mx-auto">
          Word Converter to <span className="text-blue-600">PDF</span> App
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-center mb-10 text-gray-600 max-w-md mx-auto px-2 sm:px-6">
          Upload your Word document and easily convert it to PDF format online –
          fast, free, and secure.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center space-y-6 sm:space-y-8 w-full px-4 sm:px-8"
        >
          <input
            type="file"
            accept=".doc,.docx"
            onChange={handleFileChange}
            className="hidden"
            id="FileInput"
          />
          <label
            htmlFor="FileInput"
            className="w-full flex items-center justify-center px-6 py-5 bg-gradient-to-r from-blue-100 via-indigo-50 to-white text-gray-700 rounded-xl shadow-inner cursor-pointer border border-blue-300 hover:from-blue-200 hover:to-blue-100 duration-300 hover:text-blue-700 ring-1 ring-inset ring-blue-400/20 backdrop-blur select-none truncate"
            title={selectedFile ? selectedFile.name : "Choose Word File"}
          >
            <FaFileWord className="text-3xl mr-4 text-blue-400 flex-shrink-0" />
            <span
              className={`text-lg sm:text-xl truncate ${
                selectedFile ? "text-blue-800 font-semibold" : ""
              }`}
            >
              {selectedFile ? selectedFile.name : "Choose Word File"}
            </span>
          </label>
          <button
            type="submit"
            disabled={!selectedFile}
            className="w-full sm:w-auto min-w-[180px] text-lg sm:text-xl text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:bg-gradient-to-l hover:from-blue-600 hover:to-indigo-600 disabled:bg-gray-300 disabled:cursor-not-allowed duration-300 font-bold px-8 py-3 rounded-xl shadow-lg transform hover:scale-105"
          >
            Convert to PDF
          </button>
        </form>

        {convert && (
          <div className="mt-8 text-green-600 text-center font-semibold sm:text-lg">
            {convert}
          </div>
        )}
        {downloadError && (
          <div className="mt-3 text-red-600 text-center font-semibold sm:text-lg">
            {downloadError}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
