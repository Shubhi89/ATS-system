import React , {useState} from 'react';
import Navbar from '~/components/navbar';
import img from '../images/resume-scan.gif';

export default function Upload() {
  const [isProcessing , setIsProcessing] = useState(false);
  const [statusText , setStatusText] = useState('');
  return (
    <main className="bg-[url('../images/bg-main.svg')] bg-cover">
          <Navbar />
          <section className="main-section">
            <div className='page-heading'>
              <h1>Smart feedback for your dream job</h1>
              {isProcessing? (
                <>
                   <h2>{statusText}</h2>
                   <img src={img} className='w-full'></img>
                </>
              ) : (
                <h2>Upload your resume for an ATS score and improve your chances of getting hired</h2>
              )}
            </div>
          </section>
    </main>
  )
}
