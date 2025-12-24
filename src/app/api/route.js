export const feedback=[
    {
        id:1,
        message: "good food"
    },
       {
        id:2,
        message: "mangos"
    }
]
export async function GET(request){
    return Response.json({
        status:200,
        message: "Yahoo. API created"
    })
}