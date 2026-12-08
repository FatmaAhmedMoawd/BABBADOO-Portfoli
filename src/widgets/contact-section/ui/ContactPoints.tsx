/**
 * Deprecated placeholder.
 *
 * The contact service points were removed in round 63 and nothing imports this
 * module any more. The file is kept in the project for one reason: copying a
 * newer build over an older working copy leaves behind files the newer build no
 * longer has, and the old version of this file no longer compiles. Shipping this
 * neutral version means such a copy overwrites it instead of breaking the build.
 *
 * Safe to delete in a later round.
 */
export interface ContactPointsProps {
  className?: string;
}

export const ContactPoints = (_props: ContactPointsProps) => null;

export default ContactPoints;
