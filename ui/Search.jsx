export default function Search({ query, orders = false }) {
  return (
    <form className="filters">
      <input
        name="q"
        aria-label="Search"
        placeholder={orders ? 'Search sales by title or email' : 'Search products'}
        defaultValue={query.q}
      />
      <select name="status" aria-label="Filter" defaultValue={query.status}>
        <option value="">All</option>
        {(orders ? ['Paid', 'Free'] : ['Live', 'Draft']).map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
      <button className="secondary">Search</button>
      <a href={orders ? '/studio/orders' : '/studio'}>Reset</a>
    </form>
  )
}
