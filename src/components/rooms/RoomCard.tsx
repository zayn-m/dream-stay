"use client";

import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Box from "@mui/material/Box";
import PeopleIcon from "@mui/icons-material/People";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import KingBedIcon from "@mui/icons-material/KingBed";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import type { RoomDTO } from "@/types/room";
import type { RoomRating } from "@/server/reviews/stats";
import { AMENITIES } from "./amenities";

export interface RoomCardProps {
  room: RoomDTO;
  rating?: RoomRating | null;
  available?: boolean;
  selected?: boolean;
  actionLabel?: string;
  onSelect?: (room: RoomDTO) => void;
}

export default function RoomCard({
  room,
  rating,
  available,
  selected = false,
  actionLabel = "Book this room",
  onSelect,
}: RoomCardProps) {
  const unavailable = available === false;

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform 200ms ease, box-shadow 200ms ease",
        outline: selected ? "2px solid" : "none",
        outlineColor: "primary.main",
        opacity: unavailable ? 0.6 : 1,
        "&:hover": unavailable
          ? undefined
          : { transform: "translateY(-4px)", boxShadow: "0 12px 32px rgba(0,0,0,0.08)" },
      }}
    >
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          image={room.imageUrl}
          alt={room.name}
          loading="lazy"
          sx={{ height: { xs: 200, sm: 220 }, objectFit: "cover" }}
        />
        {available !== undefined && (
          <Chip
            size="small"
            label={available ? "Available" : "Booked for these dates"}
            color={available ? "success" : "default"}
            sx={{ position: "absolute", top: 12, left: 12, bgcolor: available ? undefined : "grey.200" }}
          />
        )}
        <Chip
          label={`£${room.pricePerNight} / night`}
          sx={{
            position: "absolute",
            bottom: 12,
            right: 12,
            bgcolor: "background.paper",
            fontWeight: 700,
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "baseline", justifyContent: "space-between", mb: 1 }}
        >
          <Typography variant="h5" component="h3">
            {room.name}
          </Typography>
          {rating !== undefined && <RatingBadge rating={rating} />}
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {room.description}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 2, flexWrap: "wrap", rowGap: 1 }}>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <PeopleIcon fontSize="small" color="action" />
            <Typography variant="body2">Up to {room.capacity}</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <KingBedIcon fontSize="small" color="action" />
            <Typography variant="body2">{room.bed}</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <SquareFootIcon fontSize="small" color="action" />
            <Typography variant="body2">{room.sizeSqm} m²</Typography>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={1}>
          {room.amenities.map((key) => {
            const { label, Icon } = AMENITIES[key];
            return (
              <Tooltip key={key} title={label}>
                <Icon fontSize="small" sx={{ color: "primary.light" }} aria-label={label} />
              </Tooltip>
            );
          })}
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button
          fullWidth
          variant={selected ? "contained" : "outlined"}
          disabled={unavailable}
          onClick={() => onSelect?.(room)}
        >
          {unavailable ? "Not available" : actionLabel}
        </Button>
      </CardActions>
    </Card>
  );
}

function RatingBadge({ rating }: { rating: RoomRating | null }) {
  const label = rating
    ? `Rated ${rating.average} out of 5 from ${rating.count} ${rating.count === 1 ? "review" : "reviews"}`
    : "No reviews yet";

  return (
    <Tooltip title={label}>
      <Stack
        direction="row"
        spacing={0.25}
        sx={{ alignItems: "center", flexShrink: 0 }}
        aria-label={label}
      >
        <StarRoundedIcon fontSize="small" sx={{ color: rating ? "gold" : "action.disabled" }} />
        {rating ? (
          <>
            <Typography variant="body2" sx={{ fontWeight: 700 }}>
              {rating.average.toFixed(1)}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              ({rating.count})
            </Typography>
          </>
        ) : (
          <Typography variant="body2" color="text.secondary">
            New
          </Typography>
        )}
      </Stack>
    </Tooltip>
  );
}
