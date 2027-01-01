// to display one book information

export default function BookCard({id,title,author,category,price}){
    const imgUrl = `https://nilesh-g.github.io/learn-web/JS/images/webp/book${id}.webp`
    return <div className = "border-black p-2 inline-block m-2 w-25">
        <img src={imgUrl} width={80}/>
        <h4>{title}</h4>
        <div>by{author}</div>
        <div>Category:{category}</div>
        <div>Price:Rs.{price}</div>
    </div>
}