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
};

export async function fetchPots() {
    const url = `${import.meta.env.VITE_API_URL}/pots`

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    };

    const result = await response.json();

    return result;
};

export async function createPot({ name, target, theme } = {}) {
    if (!name || !target || !theme) {
        throw new Error("Missing required fields: 'name', 'value', 'theme' are all mandatory");
    };

    const url = `${import.meta.env.VITE_API_URL}/pots`;

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, target, theme }),
    });

    if (!response.ok) {
        throw new Error("Api error. Failed to create Pot");
    };

    const result = await response.json();

    return result.data;
};

export async function updatePot(id, { name, target, theme } = {}) {
    if (!id) {
        throw new Error("Missing required parameter: 'id' is mandatory");
    };

    const bodyPayload = {};
    if (name) bodyPayload.name = name;
    if (target) bodyPayload.target = target;
    if (theme) bodyPayload.theme = theme;

    const url = `${import.meta.env.VITE_API_URL}/pots/${id}`;

    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bodyPayload),
    });

    if (!response.ok) {
        throw new Error("Api error. Failed to update pot");
    };

    const result = await response.json();

    return result.data;
};

export async function deletePot(id) {
    if (!id) {
        throw new Error("Missing required parameter: 'id' is mandatory");
    };

    const url = `${import.meta.env.VITE_API_URL}/pots/${id}`;

    const response = await fetch(url, {
        method: "DELETE",
    });

    if (!response.ok) {
        throw new Error("Api error. Failed to delete pot");
    };

    const result = await response.json();

    return result;
};

export async function addMoneyToPot(id, amount) {
    if (!id || !amount || amount <= 0) {
        throw new Error("Valid pot ID and positive amount is required");
    };

    const url = `${import.meta.env.VITE_API_URL}/pots/${id}/add`;

    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
        throw new Error("Api error. Failed to add money");
    };

    const result = await response.json();

    return result.data.moneyAddedToPot;
};

export async function withdrawMoneyFromPot(id, amount) {
    if (!id || !amount || amount <= 0) {
        throw new Error("Valid Pot ID and positive amount is required");
    };

    const url = `${import.meta.env.VITE_API_URL}/pots/${id}/withdraw`;

    const response = await fetch(url, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
    });

    if (!response.ok) {
        throw new Error("Api error. Failed to withdraw money");
    };

    const result = await response.json();

    return result.data.moneyWithdrawnFromPot;
};