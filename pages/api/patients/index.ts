import type { NextApiRequest, NextApiResponse} from 'next';

const patients = [
  { id: 1, nom: 'Jean Dupont', age: 45},
  { id: 2, nom: 'Marie Curie', age: 52},
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    res.status(200).json(patients);
} else {
    res.status(405).json({ message: 'Méthode non autorisée'});
}
}

