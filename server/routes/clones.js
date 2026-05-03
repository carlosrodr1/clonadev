import { Router } from 'express'
import { optionalAuth } from '../middleware/auth.js'
import {
  createCloneJob,
  exportCloneJob,
  getCloneJob,
  listCloneJobs,
} from '../services/cloneService.js'

const router = Router()

router.use(optionalAuth)

router.get('/', async (req, res) => {
  try {
    const jobs = await listCloneJobs(req.user?.id ?? null)
    res.json({ jobs })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const job = await createCloneJob(req.body, req.user?.id ?? null)
    res.status(201).json({ job })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const job = await getCloneJob(req.params.id)
    if (!job) return res.status(404).json({ error: 'Clone não encontrado.' })
    return res.json({ job })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

router.post('/:id/export', async (req, res) => {
  try {
    const exported = await exportCloneJob(req.params.id)
    if (!exported) return res.status(404).json({ error: 'Clone não encontrado.' })
    return res.json({ export: exported })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router
