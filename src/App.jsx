
import Header from "../components/Header"
import Input from "../components/Input"
import React from "react"


export default function App(){

  const [meme,setMeme] = React.useState({
    topText :"",
    bottomText : "",
    imageUrl:"http://i.imgflip.com/1bij.jpg"

  })

  const [allMemeArr, setAllMemeArr ] = React.useState([])

  React.useEffect(()=>{
    fetch("https://api.imgflip.com/get_memes")
        .then(res => res.json())
        .then(data => setAllMemeArr(data.data.memes))
        
  },[])



  function handleChange(event){

    const {name,value} = event.currentTarget
    setMeme(prev => ({
      ...prev,[name]:value
    }))

  }


  function getMemeImage(){

    const num = Math.floor(Math.random()*allMemeArr.length)
    const newMemeUrl = allMemeArr[num].url
    console.log(num)
    console.log("clicked")
    console.log(newMemeUrl)
    setMeme(prev=>({
      ...prev, imageUrl:newMemeUrl
  }))

  }




  return(
  <>
  <Header/>
  <main>
  <Input handleChange = {handleChange} getMemeImage = {getMemeImage}/>
<div className="meme">
                <img src={meme.imageUrl} />
                <span className="top">{meme.topText}</span>
                <span className="bottom">{meme.bottomText}</span>
            </div>
            </main>
  </>
  )

}