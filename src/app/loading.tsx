export default function Loading() {
  return (
    <main id="main-content" className="route-loading" role="status">
      <span className="mark" aria-hidden="true">PC<span>.</span></span>
      <p>Loading portfolio</p>
      <progress aria-label="Loading progress" />
    </main>
  )
}
