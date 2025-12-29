class ReviewModels{
    id: number
    userEmail:string
    date:string
    rating:number
    book_id:number
    reviewDescription?:string

    constructor(id:number,userEmail:string,date:string,
                rating:number,book_id:number,reviewDescripion:string){
            this.id=id
            this.userEmail=userEmail
            this.date=date
            this.rating=rating
            this.book_id=book_id
            this.reviewDescription=reviewDescripion                    
    }

}
export default ReviewModels