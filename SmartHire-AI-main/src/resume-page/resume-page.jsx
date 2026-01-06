import GradientText from "../animations/textani";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import constants, { buildPresenceChecklist } from "./constants.js";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

function ResumePage( { user }) {
  

  // checking if Ai is ready or not
  const [aiReady, setAiReady] = useState(false);
  // loading states for the ai
  const [isLoading, setIsLoading] = useState(false);
  // the pdf file uploaded by the user
  const [uploadedFile, setUploadedFile] = useState(null);
  // analyzed data from the ai
  const [analysis, setAnalysis] = useState(null);
  // resume text extracted from the pdf
  const [resumeText, setResumeText] = useState("");
  // checklist for presence metrics
  const [presenceChecklist, setPresenceChecklist] = useState([]);

  
  const [data, setData] = useState({
    companyname: "",
    jobname: "",
    jobdescription: "",
  });

  const navigate = useNavigate();

  // checking if ai is ready
  useEffect(() => {
    const checkAiReady = setInterval(() => {
      if (window.puter?.ai?.chat) {
        setAiReady(true);
        clearInterval(checkAiReady);
      }
    }, 300);
    return () => clearInterval(checkAiReady);
  }, []);

  // extracting text from pdf
  const extractTextFromPDF = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const pages = await Promise.all(
      Array.from({ length: pdf.numPages }, (_, i) => pdf.getPage(i + 1))
    );
    const texts = await Promise.all(
      pages.map((page) =>
        page
          .getTextContent()
          .then((tc) => tc.items.map((item) => item.str).join(" "))
      )
    );

    return texts.join("\n").trim();
  };

const parseJSNONResponse = (reply) => {
  try {
    const match = reply.match(/\{[\s\S]*\}/);
    const parsed = match ? JSON.parse(match[0]) : {};
    if (!parsed.overallScore && !parsed.error) {
      throw new Error("Invalid AI response ");
    }
    return parsed;
  } catch (err) {
    throw new Error("Error parsing AI response: " + err.message);
  }
};

  const analyzeResume = async (text) => {
   const prompt = constants.ANALYZE_RESUME_PROMPT.replace(
      "{{DOCUMENT_TEXT}}", 
      text
    );
   const response = await window.puter.ai.chat(
    [
      {
        role:"system",
        content: "You are an expert resume analyzer... "
      },
      {
        role: "user",
        content: prompt

      },
    ], {
      model: "gpt-4o",
    }
   );

   const result = parseJSNONResponse(
    typeof response === "string" ? response : response.message?.content || ""
   );
   if (result.error) {
    throw new Error(result.error);
   }
   return result;
  };
   

    const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      return alert("Please upload a valid PDF file.");
    }
    setUploadedFile(file);
    setIsLoading(true);
    setAnalysis(null);
    setResumeText("");
    setPresenceChecklist([]);

    try {
      const text = await extractTextFromPDF(file);
      setResumeText(text);
      setPresenceChecklist(buildPresenceChecklist(text));
      setAnalysis(await analyzeResume(text));
    } catch (err) {
      alert("ss" + err.message);
      reset();
    } finally {
      setIsLoading(false);
    }
  };

  const reset = () => {
    setUploadedFile(null);
    setAnalysis(null);
    setResumeText("");
    setPresenceChecklist([]);
  };

 const handlebuttonClick = async () => {
     if (!data.jobname){
      toast.error("Please enter the job name.");
     }
     else if (!data.companyname){
      toast.error("Please enter the company name.");
     }
     
      else if (!uploadedFile){
      toast.error("Please upload your resume.");
     }
     else if (!aiReady){
      toast.error("AI is not ready yet. Please wait.");
     }
     else if (isLoading){
      toast.error("Analysis is in progress. Please wait.");
     }
     else{
      // All validations passed. Ensure analysis exists; if not, run it, then navigate to the analyzed resume page.
      try{
        let finalAnalysis = analysis;
        if (!finalAnalysis) {
          if (!resumeText) {
            toast.error("No resume text available to analyze. Please upload your resume first.");
            return;
          }
          setIsLoading(true);
          const result = await analyzeResume(resumeText);
          setAnalysis(result);
          finalAnalysis = result;
          setIsLoading(false);
        }
        navigate("/Analyzed-Resume", { state: { analysis: finalAnalysis, uploadedFile, presenceChecklist, data } });
      } catch (err) {
        setIsLoading(false);
        toast.error("Analysis failed: " + err.message);
      }
     }
  }



  return (
    <div>
      <div className="resume-text">
        <GradientText
          colors={["#e96c8fff", "#000000", "#586dcaff", "#000000", "#e96c8fff"]}
          animationSpeed={6}
          showBorder={false}
          className="resume-headline"
        >
          Smart feedback <br />
          for your dream job
        </GradientText>
        <p className="resume-description">
          Drop your resume for an ATS score and improvement tips.
        </p>
      </div>
      <div className="resume-upload-section">
        <div className="company-label">
          <label htmlFor="company-name">Company Name</label>
          <input
            type="text"
            className="company-name-input"
            placeholder="Amazon"
            value={data.companyname}
            onChange={(e) => {
              setData({ ...data, companyname: e.target.value });
            }}
          />
        </div>
        <div className="job-label">
          <label htmlFor="job-name">Job Name</label>
          <input
            type="text"
            className="job-name-input"
            placeholder="Software Engineer"
            value={data.jobname}
            onChange={(e) => {
              setData({ ...data, jobname: e.target.value });
            }}
          />
        </div>
        <div className="job-description-label">
          <label htmlFor="job-description">Job Description</label>
          <textarea
            className="jobdescription-input"
            placeholder="Write a clear & concise job description with responsibilities & expectations..."
            rows={6}
            value={data.jobdescription}
            onChange={(e) => {
              setData({ ...data, jobdescription: e.target.value });
            }}
          ></textarea>
        </div>

        {!uploadedFile && (
          <div className="upload-area">
            <div className="upload-zone">
              <div className="text-upload">
                <span className="text-icon">📄</span>
                <p>Upload your resume (PDF only)</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  disabled={!aiReady || isLoading}
                  className="hidden"
                  id="file-upload"
                />
                <label
                  htmlFor="file-upload"
                  className={`primary-button ${
                    !aiReady || isLoading ? "disabled" : ""
                  }`}
                >
                  Upload Your Resume
                </label>
              </div>
            </div>
          </div>
        )}

        {!uploadedFile && aiReady && !isLoading && (
          <div className="ai-ready">
            <p>🟢AI is ready.</p>
          </div>
        )}
        {uploadedFile && (
          <div className="file-uploaded">
            <p>Uploaded File: {uploadedFile.name}</p>
            <button className="primary-button" onClick={reset}>
              Remove
            </button>
          </div>
        )}

        {isLoading && (
          <div className="loading">
            <p>Loading...</p>
          </div>
        )}

        {analysis && (
          <div className="analysis-complete">
            <p>✅ Analysis completed!</p>
          </div>
        )}
        

        { user ? (<button 
         className="primary-button"
         onClick={handlebuttonClick}
        

        >
          Save & Analyze Resume
        </button>) : (
          <p className="login-prompt">Please log in to analyze and save your resume.</p>
        ) }
      </div>
      
      
    
      <ToastContainer />
    </div>
    
  );

}

export default ResumePage;
