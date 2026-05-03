import { Router } from 'express'
import {
  createCloneJob,
  exportCloneJob,
  getCloneJob,
  listCloneJobs,
} from '../services/cloneService.js'

const router = Router()

router.get('/', (req, res) => {
  res.json({ jobs: listCloneJobs() })
})

router.post('/', (req, res) => {
  const job = createCloneJob(req.body)
  res.status(201).json({ job })
})

router.get('/:id', (req, res) => {
  const job = getCloneJob(req.params.id)
  if (!job) return res.status(404).json({ error: 'Clone nao encontrado.' })
  return res.json({ job })
})

router.post('/:id/export', (req, res) => {
  const exported = exportCloneJob(req.params.id)
  if (!exported) return res.status(404).json({ error: 'Clone nao encontrado.' })
  return res.json({ export: exported })
})

export default router
