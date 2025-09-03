import type { NextApiRequest, NextApiResponse} from 'next';

let consultations: any[] = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json(consultations);
} else if (req.method === 'POST') {
    const { patientId, motif, observation} = req.body;
    const newConsultation = {
      id: consultations.length + 1,
      patientId,
      motif,
      observation,
      date: new Date().toISOString(),
};
    consultations.push(newConsultation);
    res.status(201).json(newConsultation);
} else {
    res.status(405).json({ message: 'Méthode non autorisée'});
}
}
