const router = require('express').Router();
const controller = require('../controller/postController');

router.get('/', controller.getAllPosts);
router.post('/', controller.addPost);

module.exports = router;