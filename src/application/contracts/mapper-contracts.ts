export interface MapperContract<TDomain, TDto> {
  toDomain: (dto: TDto) => TDomain
  toDto: (domain: TDomain) => TDto
}
