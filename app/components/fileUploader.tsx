import React, {useCallback} from 'react'
import {useDropzone} from 'react-dropzone'

const FileUploader : React.FC = () => {
    const [file , setFile] = React.useState<File | null>(null);
  const onDrop = useCallback(acceptedFiles => {
    
  }, [])
  const {getRootProps, getInputProps, isDragActive} = useDropzone({onDrop})

  return (
    <div {...getRootProps()}>
      <input {...getInputProps()} />

      <div className='space-y-4 cursor-pointer'>
        <div className='mx-auto w-16 h-16 flex items-center justify-center'>
            <img src='../icons/info.svg' alt='upload' className='size-20'></img>
        </div>
        {file ? (
            <div>

            </div>
        ) : (
            <div>
                <p className=''></p>
            </div>
        )}
      </div>
    </div>
  )
}

export default FileUploader;