import ServiceRequest from '../models/ServiceRequest.js';
import asyncHandler from '../middleware/asyncHandler.js';

const populateRequest = (query) =>
  query.populate('createdBy', 'name phone').populate('acceptedBy', 'name phone');

export const createRequest = asyncHandler(async (req, res) => {
  const { title, description, category, location } = req.body;

  if (!title || !description || !category || !location) {
    const error = new Error('Title, description, category, and location are required');
    error.statusCode = 400;
    throw error;
  }

  const request = await ServiceRequest.create({
    title,
    description,
    category,
    location,
    createdBy: req.user._id
  });

  const populated = await populateRequest(ServiceRequest.findById(request._id));
  res.status(201).json({ request: populated });
});

export const getRequests = asyncHandler(async (req, res) => {
  const { scope = 'mine', status } = req.query;
  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (scope === 'open') {
    filter.status = 'open';
  } else if (scope === 'assigned') {
    filter.acceptedBy = req.user._id;
  } else {
    filter.createdBy = req.user._id;
  }

  const requests = await populateRequest(
    ServiceRequest.find(filter).sort({ createdAt: -1 })
  );

  res.json({ requests });
});

export const acceptRequest = asyncHandler(async (req, res) => {
  const request = await ServiceRequest.findById(req.params.id);

  if (!request) {
    const error = new Error('Request not found');
    error.statusCode = 404;
    throw error;
  }

  if (request.status !== 'open') {
    const error = new Error('Only open requests can be accepted');
    error.statusCode = 409;
    throw error;
  }

  request.status = 'accepted';
  request.acceptedBy = req.user._id;
  request.acceptedAt = new Date();
  await request.save();

  const populated = await populateRequest(ServiceRequest.findById(request._id));
  res.json({ request: populated });
});

export const completeRequest = asyncHandler(async (req, res) => {
  const request = await ServiceRequest.findById(req.params.id);

  if (!request) {
    const error = new Error('Request not found');
    error.statusCode = 404;
    throw error;
  }

  if (String(request.acceptedBy) !== String(req.user._id)) {
    const error = new Error('Only the assigned hero can complete this request');
    error.statusCode = 403;
    throw error;
  }

  if (request.status !== 'accepted') {
    const error = new Error('Only accepted requests can be completed');
    error.statusCode = 409;
    throw error;
  }

  request.status = 'completed';
  request.completedAt = new Date();
  await request.save();

  const populated = await populateRequest(ServiceRequest.findById(request._id));
  res.json({ request: populated });
});
