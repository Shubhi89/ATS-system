import React , {useState} from 'react';
import Navbar from '~/components/navbar';
import scanImg from '../images/resume-scan.gif';
import homeImg from '../images/bg-main.svg';
import FileUploader from '~/components/fileUploader';

export default function Upload() {
  const [isProcessing , setIsProcessing] = useState(false);
  const [statusText , setStatusText] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setStatusText('Uploading your resume...');
  };
  return (
    <main className={`bg-[url('${homeImg}')] bg-cover`}>
          <Navbar />
          <section className="main-section">
            <div className='page-heading py-16'>
              <h1>Smart feedback for your dream job</h1>
              {isProcessing ? (
                <>
                   <h2>{statusText}</h2>
                   <img src={scanImg} className='w-full'></img>
                </>
              ) : (
                <h2>Upload your resume for an ATS score and improve your chances of getting hired</h2>
              )}
              {!isProcessing && (
                <form id='upload-form' onSubmit={handleSubmit} className='flex flex-col gap-4 mt-8'>
                  <div className='form-div'>
                    <label htmlFor='company-name'>Company Name</label>
                    <input type='text' name='company-name' placeholder='Company Name' id='company-name'/>
                  </div>
                   <div className='form-div'>
                    <label htmlFor='job-title'>Job Title</label>
                    <input type='text' name='job-title' placeholder='Job Title' id='job-title'/>
                  </div>
                   <div className='form-div'>
                    <label htmlFor='job-description'>Job Description</label>
                    <textarea rows={5} name='job-description' placeholder='Job Description' id='job-description'/>
                  </div>
                   <div className='form-div'>
                    <label htmlFor='uploader'>Upload Resume</label>
                    <FileUploader />
                  </div>

                  <button type='submit' className='primary-button'>Analyze your resume</button>
                </form>
              )}
            </div>
          </section>
    </main>
  )
}
