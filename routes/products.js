var express = require('express');
var router = express.Router();
let productModel = require('../schemas/products');
const { default: slugify } = require('slugify');

router.get('/', async function (req, res, next) {
  try {
    let result = await productModel.find({});
    res.send(result);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await productModel.findById(id);
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

router.post('/', async function (req, res, next) {
  try {
    let body = req.body;
    let newProduct = new productModel({
      title: body.title,
      slug: slugify(body.title, {
        replacement: '-',
        remove: undefined,
        lower: true,
        strict: false,
      }),
      price: body.price,
      description: body.description,
      images: body.images,
      category: body.category
    });
    await newProduct.save();
    res.send(newProduct);
  } catch (error) {
    // 400 Bad Request for validation errors
    res.status(400).send({ message: error.message });
  }
});

router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;

    // Nếu cập nhật title thì cũng cập nhật slug
    if (req.body.title) {
      req.body.slug = slugify(req.body.title, {
        replacement: '-',
        remove: undefined,
        lower: true,
        strict: false,
      });
    }

    let updatedItem = await productModel.findByIdAndUpdate(id, req.body, {
      new: true
    });
    res.send(updatedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let deletedItem = await productModel.findByIdAndDelete(id);
    res.send(deletedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

module.exports = router;
