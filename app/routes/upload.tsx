import React, { type FormEvent } from 'react'
import Navbar from '~/components/Navbar'
import { useState } from 'react';
import FileUploader from '~/components/FileUploader';
import { usePuterStore } from '~/lib/puter';
import { useNavigate } from 'react-router';
import { convertPdfToImage } from '~/lib/pdfToImage';
import { prepareInstructions, resumes } from '~/constants';
import { generateUUID } from '~/lib/utils';
function upload() {
    const { auth, isLoading, fs, ai, kv } = usePuterStore();
    const navigate=useNavigate()
    const [isProcessing, setIsProcessing] = useState(false);
    const [statusText, setStatusText] = useState('');
    const [file,setFile]=useState<File | null>(null);
const handleSelectFile = (file: File | null) => {
    setFile(file)
    }
    const handleAnalyze = async ({ companyName, jobTitle, jobDescription, file }: { companyName: string, jobTitle: string, jobDescription: string, file: File }) => {
        setIsProcessing(true);
        setStatusText('Uploading the file...');
        const uploadFile = await fs.upload([file]);

        if (!uploadFile) return setStatusText("error");
        setStatusText('Processing the file...');
     
        const imageFile = await convertPdfToImage(file)
        if (!imageFile.file) return setStatusText("failed to convert pdf to image");
        setStatusText("Uploading the image...")
        const uploadedImg = await fs.upload([imageFile.file]);
        if (!uploadedImg) return setStatusText("failed to upload image");
        setStatusText('Preparing data...');
        const uuid = generateUUID();
        const data = {
            id: uuid,
            resumePath: uploadFile.path,
            imagePath: uploadedImg.path,
            companyName,
            jobTitle,
            jobDescription,
            feedback: ''
        }
        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText("Analyzing...")
        const feedback = await ai.feedback(
            uploadFile.path,
            prepareInstructions({ jobTitle, jobDescription })
            
        )
        if (!feedback) return setStatusText("failed to analyze resume")
        const feedbackText = typeof feedback.message.content === 'string' ? feedback.message.content :
            feedback.message.content[0].text;
        data.feedback = JSON.parse(feedbackText);
        await kv.set(`resume:${uuid}`, JSON.stringify(data));
        setStatusText("Analyzing complete, redirecting..")
        console.log(data)
        navigate(`/resume/${uuid}`)

    }
    const handleSubmit = (event:FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget.closest('form');
        if (!form) return;
        const formData = new FormData(form);

        const companyName=formData.get('company-name') as string;
        const jobTitle = formData.get('job-title') as string;
        const jobDescription = formData.get('job-description') as string;
        if (!file) return;
        handleAnalyze({companyName,jobTitle,jobDescription,file});
        
    }
  return (
    <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar/>
    <section className="main-section">
      <div className="page-heading">
        <h1 className="text-5xl font-bold text-gradient">
          Smart Feedback for your dream job
                  </h1>
                  {isProcessing ? (
                      <>
                          <h2>{statusText}</h2>
                         <img src="/images/resume-scan.gif" className='w-full'/>
                      </>
                  ) : (
                      
                      <h2>Upload your resume to get started</h2>
                  
                  )}
                  {
                      !isProcessing && (
                          <form id="upload-form" onSubmit={handleSubmit} className='flex flex-col gap-4'>
                              <div className="form-div">
                              <label htmlFor='company-name'>Company Name</label>
                              <input type="text" name="company-name" id="company-name" placeholder="Company Name" />
                              </div>
                               <div className="form-div">
                              <label htmlFor='job-title'>Job Title</label>
                              <input type="text" name="job-title" id="job-title" placeholder="Job Title" />
                              </div>
                               <div className="form-div">
                              <label htmlFor='job-description'>Job Description</label>
                              <textarea rows={5} name="job-description" id="job-description" placeholder="Job Description" />
                              </div>
                              <div className="form-div">
                                  <label htmlFor='uploader'>Upload Resume</label>
                                  <FileUploader onFileSelect={handleSelectFile}/>
                              </div>
                              <button className='primary-button' type="submit">Analyze</button>
                          </form>
                      )
                  }
       
      </div>
  
   
     </section>
  </main> 
  )
}

export default upload
