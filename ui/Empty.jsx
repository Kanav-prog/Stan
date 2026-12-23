export default function Empty({ query, sales }) {
  return (
    <div className="panel text-center py-14">
      {query.q || query.status
        ? 'No matches. Try another search.'
        : sales
          ? 'Your first completed order will appear here.'
          : 'Your shelf is empty. Add a file and publish your first product.'}
    </div>
  )
}
