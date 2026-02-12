export default function Input(props){



    return(

    <div className="form">
    <form onSubmit={(e) => {
  e.preventDefault()
  props.getMemeImage()
}}>
        <label>Top Text
        <input 
        type="text" name="topText" placeholder="one does not simply"
        onChange= {props.handleChange} 
        />
        </label>
        <label>Bottom Text
        <input 
        type="text" name="bottomText" placeholder="walk into mordor"
        onChange= {props.handleChange}
        />
        </label>
        <button type="button" onClick={props.getMemeImage}>Get a new Meme Image</button>
    </form>
    </div>

    )

}