import React, {useState} from 'react'


export default function TextForm(props) {

    const handleUpClick = ()=>{
        //console.log("button was clicked" + text)
        let newText = text.toUpperCase();
        setText(newText)
        props.showAlert("Converted to Uppercase!","success");
    }

    const handleLoClick = ()=>{
      //console.log("button was clicked" + text)
      let newText = text.toLowerCase();
      setText(newText)
      props.showAlert("Converted to Lowercase!","success");
    }

      const handleClearClick = ()=>{
        //console.log("button was clicked" + text)
        let newText = ("");
        setText(newText)
        props.showAlert("Text is Cleared!","success");
  }
    const handleOnChange = (event)=>{
        //console.log("on Change")
        setText(event.target.value)
    }

    const handleCopy = () =>{
      var text = document.getElementById("myBox");
      text.select();
      navigator.clipboard.writeText(text.value);
      props.showAlert("Text Copied!","success");
    }

    const handleExtraSpaces = () =>{
      let newText = text.split(/[ ]+/);
      setText(newText.join(" "))
      props.showAlert("Extra Spaces Removed!","success");
    }
    
    const [text, setText] = useState("");

  return (
    <>
    <div className='container' style={{color : props.mode === 'dark'?'white':'black'}}>
        <h1>{props.heading}</h1>
<div class="mb-3">
  <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor : props.mode === 'dark'?'#192841':'white',color : props.mode === 'dark'?'white':'black'}} id="myBox" rows="8"></textarea>
</div>
<button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
<button className="btn btn-primary mx-2" onClick={handleLoClick}>Convert to Lowercase</button>
<button className="btn btn-primary mx-2" onClick={handleClearClick}>Clear Text</button>
<button className="btn btn-primary mx-2" onClick={handleCopy}>Copy Text</button>
<button className="btn btn-primary mx-2" onClick={handleExtraSpaces}>Remove Extra Space</button>


    </div>
    <div className="container my-3" style={{color : props.mode === 'dark'?'white':'black'}}>
      <h1>Your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>{0.008*text.split(" ").length} minutes to read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter something in the Textbox above to preview it"}</p>
    </div>
    </>
  )
}
