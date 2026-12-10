import React from 'react';
import { Box, Card, CardContent, CardMedia, Grid, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import IRS from './assets/IRS.jpg';
import angelikaGronska from './assets/osoby/angelika-gronska.webp';
import adamWargal from './assets/osoby/adam-wargal.webp';
import wojciechLachowski from './assets/osoby/wojciech-lachowski.webp';
import patrycjaSlosarczyk from './assets/osoby/patrycja-slosarczyk.webp';
import SectionGrid from './SectionGrid';
import useRefs from './common/hooks/useRefs';

interface CoachCard {
  image: string;
  titleKey: string;
  nameKey: string;
  descriptionKeys: Array<string>;
  imagePosition?: string;
  md?: 6 | 12;
}

/**
 * Sekcja klubu i trenerów. Wyświetla karty z nazwami, zdjęciami i opisami klubu oraz aktualnej kadry IRS.
 *
 *   *CELOWA*     - Przedstawić odwiedzającym klub oraz osoby prowadzące treningi.
 *   *SPRAWCZA*   - Strona główna renderuje sekcję, a nawigacja przewija do niej za pomocą referencji.
 *   *FORMALNA*   - Karta klubu poprzedza karty trenerów. Na wąskim ekranie wszystkie karty układają się w jednej kolumnie.
 *   *MATERIALNA* - Korzysta z listy kart, zaimportowanych zdjęć, tłumaczeń i referencji `coachRef`.
 */
const Coach: React.FC = () => {
  const { coachRef } = useRefs();
  const { t } = useTranslation();
  const cards: Array<CoachCard> = [
    {
      image: IRS,
      titleKey: 'club.club',
      nameKey: 'club.name',
      descriptionKeys: ['club.description.p1', 'club.description.p2', 'club.description.p3'],
      md: 12,
    },
    {
      image: adamWargal,
      titleKey: 'coach.coach',
      nameKey: 'coach.name',
      descriptionKeys: ['coach.description.p1', 'coach.description.p2', 'coach.description.p3'],
      imagePosition: 'center 38%',
    },
    {
      image: angelikaGronska,
      titleKey: 'coach.coach',
      nameKey: 'coach.profiles.angelika.name',
      descriptionKeys: [
        'coach.profiles.angelika.description.p1',
        'coach.profiles.angelika.description.p2',
        'coach.profiles.angelika.description.p3',
        'coach.profiles.angelika.description.p4',
      ],
    },
    {
      image: wojciechLachowski,
      titleKey: 'coach.coach',
      nameKey: 'coach.profiles.wojciech.name',
      descriptionKeys: ['coach.profiles.wojciech.description.p1'],
    },
    {
      image: patrycjaSlosarczyk,
      titleKey: 'coach.coach',
      nameKey: 'coach.profiles.patrycja.name',
      descriptionKeys: [
        'coach.profiles.patrycja.description.p1',
        'coach.profiles.patrycja.description.p2',
        'coach.profiles.patrycja.description.p3',
      ],
    },
  ];

  return (
    <Box ref={coachRef}>
      <SectionGrid>
        <Grid container spacing={4}>
          {cards.map((card) => (
            <Grid item xs={12} md={card.md || 6} key={card.nameKey} sx={{ display: 'flex' }}>
              <Card
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: 1,
                }}
              >
                <CardMedia
                  title={t(card.nameKey as any)}
                  image={card.image}
                  sx={{
                    paddingTop: '56.25%',
                    backgroundPosition: card.imagePosition,
                  }}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="h4">{t(card.titleKey as any)}</Typography>
                  <Typography variant="h5">{t(card.nameKey as any)}</Typography>
                  {card.descriptionKeys.map((descriptionKey, index) => (
                    <Typography
                      variant="body1"
                      gutterBottom={index < card.descriptionKeys.length - 1}
                      key={descriptionKey}
                    >
                      {t(descriptionKey as any)}
                    </Typography>
                  ))}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </SectionGrid>
    </Box>
  );
};

export default Coach;
