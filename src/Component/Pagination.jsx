const Pagination = ({ page, setPage }) => {
  return (
    <div className="flex justify-center gap-4 my-5">
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="bg-gray-300 px-4 py-2"
      >
        Prev
      </button>

      <span>Page {page}</span>

      <button
        onClick={() => setPage(page + 1)}
        className="bg-gray-300 px-4 py-2"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;