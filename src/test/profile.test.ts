import { describe, expect, it } from 'vitest';
import { profileSchema } from '@/lib/profile';
const valid = {display_name:'Samuel',avatar_url:'',github_username:'',show_tips:true,reduce_motion:false};
describe('Private profile validation', () => {
 it('requires a nonblank display name',()=>{expect(profileSchema.safeParse({...valid,display_name:'  '}).success).toBe(false);});
 it('limits display names to 80 characters',()=>{expect(profileSchema.safeParse({...valid,display_name:'a'.repeat(81)}).success).toBe(false);});
 it('allows empty optional avatar and GitHub details',()=>{expect(profileSchema.safeParse(valid).success).toBe(true);});
 it('rejects unsafe avatar addresses',()=>{for(const avatar_url of ['javascript:alert(1)','http://example.com/a','https://user:password@example.com/a']) expect(profileSchema.safeParse({...valid,avatar_url}).success).toBe(false);});
 it('accepts HTTPS avatar addresses',()=>{expect(profileSchema.safeParse({...valid,avatar_url:'https://example.com/avatar.png'}).success).toBe(true);});
 it('accepts GitHub handles but not URLs or invalid handles',()=>{expect(profileSchema.safeParse({...valid,github_username:'sam-dev'}).success).toBe(true);for(const github_username of ['https://github.com/sam','-sam','sam--dev','a'.repeat(40)]) expect(profileSchema.safeParse({...valid,github_username}).success).toBe(false);});
 it('rejects client-supplied ownership and public visibility',()=>{expect(profileSchema.safeParse({...valid,id:'another-user'}).success).toBe(false);expect(profileSchema.safeParse({...valid,is_public:true}).success).toBe(false);});
});
