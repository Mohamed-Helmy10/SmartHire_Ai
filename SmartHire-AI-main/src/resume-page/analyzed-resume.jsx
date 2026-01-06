import { useLocation } from "react-router-dom";
import GradientText from "../animations/textani";
import { useEffect, useState } from "react";
import { METRIC_CONFIG } from "./constants.js";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min?url";
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

function AnalyzedResume() {
  const location = useLocation();
  const { analysis, uploadedFile, data } = location.state || {};
  const [imageSrc, setImageSrc] = useState(null);


  useEffect(() => {
    let cancelled = false;

    const renderPdfToImage = async () => {
      if (!uploadedFile) return;
      try {
        const arrayBuffer = await uploadedFile.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        const page = await pdf.getPage(1);
        const scale = 1.5;
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: context, viewport }).promise;
        if (cancelled) return;
        const dataUrl = canvas.toDataURL("image/png");
        setImageSrc(dataUrl);
      } catch (err) {
        console.error("Failed to render PDF to image:", err);
        setImageSrc(null);
      }
    };


    renderPdfToImage();


    return () => { cancelled = true; };


  }, [uploadedFile]);



  if (!analysis) {
    return <div>No analysis data available. Please go back and analyze your resume.</div>;
  }

  return (
    <div className="container-resume">
       <div className="resume-title">
            <GradientText
          colors={["#e96c8fff", "#000000", "#586dcaff", "#000000", "#e96c8fff"]}
          animationSpeed={6}
          showBorder={false}
          className="resume-title"
        >
         <h2>Resume Analysis for {data?.jobname} at {data?.companyname}</h2>
        </GradientText>
          
         </div>





      <div className="main-con">
        <div className="pdf-photo-sec">
          <div className="pdf-photo">
            {uploadedFile && (
              <div className="pdf-container">
                {imageSrc ? (
                  <img src={imageSrc} alt="Resume preview" className="pdf-embed" />
                ) : (
                  <iframe
                    src={URL.createObjectURL(uploadedFile)}
                    className="pdf-embed"
                    title="Resume PDF"
                  />
                )}
              </div>
            )}
          </div>
        </div>
        <div className="analyzed-sec">
         <div className="overall-box">
          <div className="overall-score">

            
            <h3>🏆 Overall Score: <span>{analysis.overallScore}</span></h3>
            <div className={`overall-color ${parseInt(analysis.overallScore) >= 7 ? 
            'score-status-excellent'
               : parseInt(analysis.overallScore) >=4 ? 'score-status-good' : 
               'score-status-improvement'}`}>
             
             <div className="overall-text">
               {parseInt(analysis.overallScore) >= 7
                ? "🌟 Excellent"
                : parseInt(analysis.overallScore) >= 4
                ? " 👍 Good"
                : " 👎 Needs Improvement"}
             </div>

            </div>
            
            <div
              className={`progress-bar ${parseInt(analysis.overallScore) >= 7 ? 'score-status-excellent' : parseInt(analysis.overallScore) >= 4 ? 'score-status-good' : 'score-status-improvement'}`}
              style={{
               
                ['--progress']: `${Math.max(0, Math.min(100, (parseFloat(analysis.overallScore) || 0) / 10 * 100))}%`,
              }}
            />
          </div>
          <div className="performance-metrics">
          
            {METRIC_CONFIG.map((metric) => (
              <div key={metric.key} className="metric-item">
                <span className="metric-icon">{metric.icon}</span>
                <span className="metric-label">{metric.label}</span>
                <span className="metric-value">{analysis.performanceMetrics[metric.key]}/10</span>
              </div>
            ))}
          </div>
          </div>
          <div className="strengths-container">
          <div className="feature-card-green">
            <div className="circle-icon-green">
              <span>✅</span>
            </div>
            <h4>Strengths</h4>
            <div className="strenghs-container">
            <ul>
              {analysis.strengths?.slice(0, 3).map((strength, index) => (
                <li key={index} className="list-item-green">{strength}</li>
              ))}
            </ul>
           </div>
          </div>
          <div className="improvement-container">
          <div className="improvements">
             <div className="circle-icon-orange">
              <span>📃</span>
            </div>
            <h4>Improvements</h4>
            <ul>
               {analysis.improvements?.slice(0, 3).map((improvement, index) => (
                <li key={index} className="list-item-orange">{improvement}</li>
              ))}
            </ul>
          </div>
          </div>
          </div>
          <div className="summary-container">
            <div className="summary-heading">
              <div className="purple-circle">
                <span>📝</span>
              </div>
              <h3>Resume Summary</h3>
            </div>
            <div className="summary-text">
              <p>{analysis.summary}</p>
            </div>
          </div>

           <div className="action-items-container">
            <div className="insight-con">
            <div className="purple-circle">
              <span>🔍</span>
            </div>
            <h3>Resume insights</h3>
            </div>
            <div className="action-items-heading">
              <div className="insight-heading">
              <div className="gray-circle">
                <span>🎯</span>
              </div>
              <h3>Action items</h3>
            </div>
            <div className="action-items-text">
              <ul>
              {analysis.actionItems.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
            </div>
            </div>

             <div className="pro-tips">
              <div className="tips-heading">
            <span>💡</span>
            <h4>Pro Tips</h4>
            </div>
            <ul>
              {analysis.proTips.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          </div>
          
         
          
          <div className="ats-checklist">
            <div className="ats-text-con">
            <div className="ats-heading">
            <div className="ats-circle">
            <span>🤖</span>
            </div>
            <h4>ATS optmization</h4>
            </div>
            <div className="ats-text">
              <h4>What is ATS</h4>
              <p>Applicant Tracking Systems (ATS) are software 
                applications used by employers to manage the 
                recruitment process. They help in sorting, scanning, 
                and ranking resumes based on keywords, skills, 
                and other criteria to identify the most suitable 
                candidates for a job opening.</p>
            </div>
            </div>
            <div className="ats-text">
              <div className="ats-heading2">
              <span>🤖</span>
            <h4>ATS Checklist</h4>
            </div>
            <ul>
              {analysis.atsChecklist.map((check, index) => (
                <li key={index}>{check}</li>
              ))}
            </ul>
            </div>
          </div>
         
         
        </div>
      </div>
    </div>
  );
}

export default AnalyzedResume;
