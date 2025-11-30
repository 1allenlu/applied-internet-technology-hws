import express from 'express'
import cors from 'cors'

// class that encapsulates data and provides methods for:
// 1. searching for an object based on an id field
// 2. find an object and push an element to an array in that object
class DataAccess {
  constructor(data) {
    this.data = data 
  }

  findById(id) {
    return this.data.reduce((foundObj, curObj) => {
      return id === curObj.id ? curObj : foundObj
    }, null) 
  }

  findOneAndPush(id, fieldName, item) {
    const obj = this.findById(id)
    if(obj !== null) {
      obj[fieldName].push(item)
    } else {
      throw new Error(`object with id ${id} not found`)
    }
    return obj
  }
}

const app = express()

// leaving out cors middleware; use proxy instead
// app.use(cors())

// parse json bodies
app.use(express.json())

// nyu student club data 
const initClubData = [
  { id: 'winc', name: 'WinC', members: ['Alice'] },
  { id: 'techatnyu', name: 'tech@nyu', members: ['Bob'] },
  { id: 'bugsatnyu', name: 'BUGS@NYU', members: ['Carol', 'Dave'] },
  { id: 'acm', name: 'ACM', members: ['Eve'] },
]

// in-memory "data store"
const clubDao = new DataAccess(initClubData)

app.use((req, res, next) => {
  console.log(req.method, req.path)
  console.log('req.body:', req.body)
  next()
})

app.get('/api/clubs', (req, res) => {
  res.json(clubDao.data)
})

app.post('/api/clubs/:id', (req, res) => {
  try {
    const club = clubDao.findOneAndPush(req.params.id, 'members', req.body.member)
    res.json({success: true, error: null, club})
  } catch (e) {
    console.log(e)
    res.json({success: false, error: e, club: null})
  }
})

app.listen(3000)

