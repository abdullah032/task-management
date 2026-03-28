import mongoDB from "../models/mongoDB.js";

export default async function getAllTasks(id, url) {
  try {
    // Extract all params from URL. (It returns a string)
    const queryParameters = new URL(url).searchParams;

    const URLAllParams = new URLSearchParams(queryParameters);

    const params = { page: undefined, limit: undefined };

    for (const [key, value] of URLAllParams.entries()) {
      params[key] = Number(value);
    }

    const page = params.page || 1;

    let limit = params.limit;

    if (limit >= 50) {
      limit = 50;
    } else {
      limit = limit || 10;
    }

    const skip = (page - 1) * limit;

    const response = await mongoDB.find("Task", { userId: id }, null, {
      skip,
      limit,
    });

    const totalItems = await mongoDB.countItems("Task", { userId: id });
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    const hasNext = page < totalPages;
    const hasPrev = page > 1;

    return {
      data: response,
      pagination: {
        page,
        totalItems,
        totalPages,
        hasNext,
        hasPrev,
      },
    };
  } catch (error) {
    console.log(error);

    throw error;
  }
}
