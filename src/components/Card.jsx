const Card = (props) => {
    return (
        <div
            style={{ backgroundColor:props.bgColor}}
            className="p-5 rounded-md align-middle justify-items-center text-center flex-grow"
          >
            <h1 className="font-medium text-2xl">{props.title}</h1>
            <p>{props.subtitle}</p>
          </div>
    )
}

export default Card;