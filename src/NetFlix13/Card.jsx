import React from "react";

function Card(props) {
    return (<>
   
        <div className="cards">
            <div className="card">

                <img
                    src={props.imgsrc}
                    alt="mypic"
                    className="image_name"
                />
                <div className="cardInfo">
                    <span className="card_catogory">{props.title}</span>


                    <h1 className="card_title">{props.sname}</h1>
                    <a href={props.link} target="_blank">
                        <button>Watch Now</button>
                    </a>

                </div>
            </div>

 
            

        </div>
    </>);

}

export default Card;