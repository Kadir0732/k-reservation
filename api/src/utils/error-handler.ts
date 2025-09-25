class ErrorHandler extends Error{
    status: number = 500

    constructor(message:string, status: number, errorOptions: ErrorOptions){
        super(message,errorOptions)
        this.name = "Error Handler"
        this.status = status
    }
}