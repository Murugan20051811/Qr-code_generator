import React, { useState } from 'react'

//usestate, async function, fetch,blob,  events, ......

export const Qrcodegenerator = () => {
  const[img,setImg] = useState();
  const[loading,setLoading] = useState();
  const[qrdata,setQrdata] = useState("http://localhost:3000/cs/");
  const[qrsize,setQrsize] = useState("150");

  async function generate(){
   setLoading(true);
   try{
     const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`;
     setImg(url);
   }
   catch(error){
    console.error("Enter generating QR-code",error);
   }
   finally{
    setLoading(false);
   }
  }
   function Download(){
    fetch(img)
     .then((response) => response.blob()) //blob used to convert the qr-code image to file
     .then((blob) => {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "QR-Code image.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
     })
     .catch((error) =>{
      console.error("Enter generating QR-code",error);
     });
  }
  return (
    <div className='v1'>
        <h1>QR-CODE GENERATOR</h1>
        {loading && <p>Please wait...</p>}
        {img && <img src={img} alt='Wait'/>}
        <div id='v2'>
            <label htmlFor='dataInput' className='n1'>Data for Qr-code:</label>
            <input type='text' value={qrdata} onChange={(e) => setQrdata(e.target.value)} id='dataInput' placeholder='Enter Data for Qr-code'/>
            <label htmlFor='sizeInput' className='n1'>Size for Qr-code:</label>
            <input type='text' value={qrsize}  onChange={(e) => setQrsize(e.target.value)}  id='sizeInput' placeholder='Enter Size for Qr-code'/>
        </div>
        <div>
            <button className='n2' disable={loading} onClick={generate}>Generator Qr-code</button>
        <button className='n3' onClick={Download}>Download Qr-code</button>
        </div>
    </div>
  );
};

export default Qrcodegenerator