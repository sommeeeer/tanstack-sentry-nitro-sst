import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'

const throwServerError = createServerFn().handler(async () => {
  throw new Error('Sentry Server Function Test Error')
})

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="flex gap-2 p-8">
      <button
        className="cursor-pointer rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
        type="button"
        onClick={() => {
          throw new Error('Sentry Client Test Error')
        }}
      >
        Break the client
      </button>
      <button
        className="cursor-pointer rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
        type="button"
        onClick={async () => {
          await throwServerError()
        }}
      >
        Break server function
      </button>
      <button
        className="cursor-pointer rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
        type="button"
        onClick={async () => {
          await fetch('/api/error')
        }}
      >
        Break API route
      </button>
    </div>
  )
}
