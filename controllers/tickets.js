const Ticket = require('../models/ticket')

const index = async (req, res) => {
    const foundTickets = await Ticket.find()
    console.log(foundTickets)
    res.render('tickets/index.ejs', { tickets: foundTickets })
}

const showNewForm = (req, res) => {
    res.render('tickets/news.ejs')
}

const create = async (req, res) => {
    req.body.owner = req.session.user._id
    console.log(req.body)

    const createdTicket = await Ticket.create(req.body)
    console.log(createdTicket)
    res.redirect('/tickets')
}

const show = async (req, res) => {
    const foundTicket = await Ticket.findById(req.params.id).populate('owner', 'username')

    if (!foundTicket) {
        return res.render('error.ejs', { message: 'Ticket not found.' })
    }

    console.log(foundTicket)
    res.render('tickets/show.ejs', { ticket: foundTicket })
}

const edit = async (req, res) => {
    const foundTicket = await Ticket.findById(req.params.ticketId)

    if (!foundTicket) {
        return res.render('error.ejs', { message: 'Ticket not found.' })
    }

    if (!foundTicket.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this.' })
    }

    res.render('tickets/edit.ejs', { tickets: foundTicket })
}

const update = async (req, res) => {
    const foundTicket = await Ticket.findById(req.params.ticketId)

    if (!foundTicket) {
        return res.render('error.ejs', { message: 'Ticket not found.' })
    }

    if (!foundTicket.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this.' })
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(req.params.ticketId, {
        subject: req.body.subject,
        location: req.body.location,
        description: req.body.description,
    }, { runValidators: true })

    console.log(updatedTicket)
    res.redirect(`/tickets/${req.params.ticketId}`)
}

const deleteTicket = async (req, res) => {
    const foundTicket = await Ticket.findById(req.params.ticketId)

    if (!foundTicket) {
        return res.render('error.ejs', { message: 'Ticket not found.' })
    }

    if (!foundTicket.owner.equals(req.session.user._id)) {
        return res.render('error.ejs', { message: 'Only the owner can do this.' })
    }

    await Ticket.findByIdAndDelete(req.params.ticketId)
    res.redirect('/tickets')
}

module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteTicket,
}
