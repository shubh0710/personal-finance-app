export async function fetchTransactions({ search, category, sort, page = 1, limit = 10 } = {}) {
    const params = {};
    params.page = page;
    params.limit = limit;
    if (search) params.search = search;
    if (category) params.category = category;
    if (sort) params.sort = sort;

    const queryString = new URLSearchParams(params).toString();
    const url = `${import.meta.env.VITE_API_URL}/transactions${queryString ? `?${queryString}` : ''}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    };

    const result = await response.json();

    return result;
}