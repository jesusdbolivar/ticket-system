
interface Ticket{
    id:number,
    title:string,
    status:string,
    author:string,
}
interface Props{
    tickets:Array<Ticket>
}
export function TicketList({tickets}:Props){
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th></th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>{tickets.map((ticket:Ticket) => (
                <tr key={ticket.id}>
                    <td>{ticket.id}</td>
                    <td>{ticket.title}</td>
                    <td>{ticket.status}</td>
                </tr>
            ))}</tbody>
        </table>
    )
}