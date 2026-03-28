import Task from "./taskModal.js";
import User from "./userModal.js";
import OTP from "./otpModal.js";

const collections = { Task, User, OTP };
const defaultPag = { skip: 0, limit: 0 };

const mongoDB = (() => {
  const find = (
    collection,
    filter = {},
    projection = null,
    pagination = defaultPag,
  ) =>
    collections[collection]
      .find(filter, projection)
      .sort({ createdAt: -1 })
      .skip(pagination.skip)
      .limit(pagination.limit);

  const findById = (collection, id, projection = null) =>
    collections[collection].findById(id, projection);

  const update = (collection, filter, newData) =>
    collections[collection].findByIdAndUpdate(filter, newData);

  const del = (collection, filter = {}) =>
    collections[collection].findByIdAndDelete(filter);

  const create = (collection, data) => collections[collection].create(data);

  const countItems = (collection, filter = {}) =>
    collections[collection].countDocuments(filter);
  return { find, findById, update, del, create, countItems };
})();

export default mongoDB;
