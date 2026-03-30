import './App.css';
import  {useState} from 'react';

import { FacebookIcon, WhatsappIcon } from "react-share";
import {  LinkedinIcon } from 'react-share';
const App = () => {
  const url = "https://dummyjson.com/quotes";
  let quoteData = {
    quote: "Let time be your only competitor.",
    author: "Ahmed Saber"
  }
  const [quoteUpdates, setQuote] = useState(quoteData)
  const[n , setN] = useState(0)
  const[copiedQuote , setCopiedQuote] = useState("")
  const generateQuote = () => {
    fetch(url)
      .then(response => response.json())
      .then(data => {
        // console.log(data.quotes)
        setQuote(data.quotes[n])
        if(n<29){
          setN(n => n+1)
          console.log(n);
          
        }else {
          setN(0)
        }
      });
  }

  const copy = () => {
    const textToCopy = `${quoteUpdates.author} once said: ${quoteUpdates.quote}`
    navigator.clipboard.writeText(textToCopy)
    setCopiedQuote(textToCopy)
    alert('copied')
  }
 
  const shareToSocialMedia = (clicker) => {
    const text = copiedQuote;
    const socialmedia = clicker
    const url = `${socialmedia}${encodeURIComponent(text)}`;
    window.open(url, "_blank")

  }
  
  return (
    <>
      <h1>Quote Generator React App</h1>
      <div className="container">
        <p>{quoteUpdates.quote}</p>
        <span>{quoteUpdates.author}</span>
        <div className="btns">
          <button onClick={copy} className="btn">Copy</button>
          <button onClick={generateQuote}>Generate Another Quote</button>
          
          <div >
            <p>Share Quote</p>
            <div className="icons">
              <LinkedinIcon round onClick={()=>shareToSocialMedia('https://www.linkedin.com/sharing/share-offsite/?text=')} style={{cursor:'pointer'}} />
              <FacebookIcon round onClick={()=>shareToSocialMedia('https://www.facebook.com/sharer/sharer.php?text=')} style={{cursor:'pointer'}}/>
              <WhatsappIcon round onClick={()=>shareToSocialMedia('https://wa.me/?text=')} style={{cursor:'pointer'}}/>

            </div>
            
          </div>
        </div>
      </div>
    </>
  )
}


export default App;
