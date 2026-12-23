const Article = require('../models/article')

const index = async (req, res) => {
    const foundArticles = await Article.find()
    console.log(foundArticles)
    res.render('articles/index.ejs', { article: foundArticles })
}

const showNewForm = (req, res) => {
    res.render('articles/new.ejs')
}

const create = async (req, res) => {
    const createdArticle = await Article.create(req.body)
    console.log(createdArticle)
    res.redirect('/article')
}

const show = async (req, res) => {
    const foundArticle = await Article.findById(req.params.articleId)

    if (!foundArticle) {
        return res.render('error.ejs', { message: 'Article not found.' })
    }

    res.render('articles/show.ejs', { article: foundArticle })
}

const edit = async (req, res) => {
    const foundArticle = await Article.findById(req.params.articleId)

    if (!foundArticle) {
        return res.render('error.ejs', { message: 'Article not found.' })
    }

    res.render('articles/edit.ejs', { article: foundArticle })
}

const update = async (req, res) => {
    const updatedArticle = await Article.findByIdAndUpdate(req.params.articleId, req.body, { runValidators: true })

    if (!updatedArticle) {
        return res.render('error.ejs', { message: 'Article not found.' })
    }

    res.redirect(`/articles/${req.params.articleId}`)
}

const deleteArticle = async (req, res) => {
    const deletedArticle = await Article.findByIdAndDelete(req.params.articleId)

    if (!deletedArticle) {
        return res.render('error.ejs', { message: 'Article not found.' })
    }

    res.redirect('/articles')
}

module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteArticle,
}
